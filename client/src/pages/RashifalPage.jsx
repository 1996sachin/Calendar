import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { ErrorBox, Loading } from '../components/State.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

export default function RashifalPage() {
  const [period, setPeriod] = useState('daily');
  const { data, loading, error } = useApi(() => api.get(`/rashifal?period=${period}`).then((r) => r.data), [period]);
  return (
    <>
      <Seo title="Rashifal" description="Daily, weekly and monthly Nepali horoscope for all 12 zodiac signs." />
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold">Rashifal</h1>
        <div className="flex gap-2">{['daily', 'weekly', 'monthly'].map((p) => <button key={p} className={`btn ${period === p ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setPeriod(p)}>{p}</button>)}</div>
      </div>
      {loading && <Loading label="Loading rashifal" />}
      {error && <ErrorBox error={error} />}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data?.map((item) => <article key={item.sign} className="panel rounded-md p-4"><h2 className="font-bold capitalize">{item.sign}</h2><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.content}</p><p className="mt-3 text-xs text-slate-500">Lucky: {item.luckyColor}, {item.luckyNumber}</p></article>)}
      </div>
    </>
  );
}
