import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { api } from '../services/api.js';

export default function ConverterPage() {
  const [adDate, setAdDate] = useState(new Date().toISOString().slice(0, 10));
  const [bs, setBs] = useState({ year: 2083, month: 2, day: 11 });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function convert(path) {
    setError('');
    try {
      const query = path === 'ad-to-bs' ? `date=${adDate}` : `year=${bs.year}&month=${bs.month}&day=${bs.day}`;
      const { data } = await api.get(`/converter/${path}?${query}`);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  return (
    <>
      <Seo title="Date Converter" description="Convert Nepali BS dates to Gregorian AD and AD dates to BS with tithi and holidays." />
      <h1 className="mb-5 text-2xl font-bold">Date Converter</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="panel rounded-md p-5">
          <h2 className="mb-4 font-semibold">AD to BS</h2>
          <input className="input w-full" type="date" min="2026-04-14" max="2027-04-13" value={adDate} onChange={(e) => setAdDate(e.target.value)} />
          <p className="mt-2 text-xs text-slate-500">Supported range: 2083-01-01 to 2083-12-30 BS.</p>
          <button className="btn btn-primary mt-4" onClick={() => convert('ad-to-bs')}>Convert</button>
        </section>
        <section className="panel rounded-md p-5">
          <h2 className="mb-4 font-semibold">BS to AD</h2>
          <div className="grid grid-cols-3 gap-2">
            {['year', 'month', 'day'].map((field) => <input key={field} className="input" type="number" min={field === 'year' ? 2083 : 1} max={field === 'year' ? 2083 : field === 'month' ? 12 : 32} value={bs[field]} onChange={(e) => setBs({ ...bs, [field]: e.target.value })} />)}
          </div>
          <p className="mt-2 text-xs text-slate-500">Year is fixed to BS 2083 for this calendar dataset.</p>
          <button className="btn btn-primary mt-4" onClick={() => convert('bs-to-ad')}>Convert</button>
        </section>
      </div>
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {result && (
        <section className="panel mt-5 rounded-md p-5">
          <h2 className="text-lg font-bold">Result</h2>
          <p className="mt-2">AD: <strong>{result.ad}</strong></p>
          <p>BS: <strong>{result.bs.year}-{String(result.bs.month).padStart(2, '0')}-{String(result.bs.day).padStart(2, '0')}</strong></p>
          <p>Weekday: <strong>{result.weekday}</strong></p>
          <p>Tithi: <strong>{result.tithi}</strong></p>
          <p>Holiday: <strong>{result.holidays?.map((holiday) => holiday.title).join(', ') || result.holiday?.title || 'None'}</strong></p>
        </section>
      )}
    </>
  );
}
