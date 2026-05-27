import Seo from '../components/Seo.jsx';
import { ErrorBox, Loading } from '../components/State.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

export default function RatesPage() {
  const forex = useApi(() => api.get('/rates/forex').then((r) => r.data), []);
  const metals = useApi(() => api.get('/rates/metals').then((r) => r.data), []);
  return (
    <>
      <Seo title="Forex and Gold Rates" description="Nepal foreign exchange, gold and silver rates with buying and selling prices." />
      <h1 className="mb-5 text-2xl font-bold">Rates</h1>
      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <section className="panel rounded-md p-5">
          <h2 className="mb-4 text-lg font-bold">Foreign Exchange</h2>
          {forex.loading && <Loading label="Loading forex" />}
          {forex.error && <ErrorBox error={forex.error} />}
          {forex.data && <p className="mb-3 text-xs text-slate-500">{forex.data.date} {forex.data.bsDate ? `· BS ${forex.data.bsDate}` : ''} · {forex.data.source}</p>}
          {forex.data && <table className="w-full text-sm"><thead><tr className="text-left text-slate-500"><th className="py-2">Currency</th><th>Unit</th><th>Buying</th><th>Selling</th></tr></thead><tbody>{forex.data.rates.map((rate) => <tr key={rate.currency} className="border-t border-slate-100 dark:border-slate-800"><td className="py-3 font-semibold">{rate.currency}</td><td>{rate.unit}</td><td>{rate.buying}</td><td>{rate.selling}</td></tr>)}</tbody></table>}
        </section>
        <section className="panel rounded-md p-5">
          <h2 className="mb-4 text-lg font-bold">Gold and Silver</h2>
          {metals.loading && <Loading label="Loading metals" />}
          {metals.data && <p className="mb-3 text-xs text-slate-500">{metals.data.date} {metals.data.bsDate ? `· BS ${metals.data.bsDate}` : ''} · {metals.data.source}</p>}
          {metals.data && <div className="grid gap-3 text-sm"><Rate label="Hallmark Gold" value={`Rs. ${metals.data.hallmarkGold} / tola`} /><Rate label="Tejabi Gold" value={`Rs. ${metals.data.tejabiGold} / tola`} /><Rate label="Silver" value={`Rs. ${metals.data.silver} / tola`} /></div>}
        </section>
      </div>
    </>
  );
}

function Rate({ label, value }) {
  return <div className="rounded-md bg-slate-50 p-3 dark:bg-slate-800"><p className="text-slate-500">{label}</p><p className="text-lg font-bold">{value}</p></div>;
}
