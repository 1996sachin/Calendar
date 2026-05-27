import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

export default function HolidaysPage() {
  const [type, setType] = useState('');
  const { data } = useApi(() => api.get(`/holidays${type ? `?type=${type}` : ''}`).then((r) => r.data), [type]);
  return (
    <>
      <Seo title="Government Holidays" description="Nepal government public, optional, festival and national holiday list." />
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold">Government Holidays</h1>
        <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All</option><option value="public">Public</option><option value="optional">Optional</option><option value="festival">Festival</option><option value="national">National</option><option value="regional">Regional</option>
        </select>
      </div>
      <div className="grid gap-3">
        {data?.map((holiday) => (
          <article key={holiday.id} className="panel rounded-md p-4">
            <h2 className="font-bold">{holiday.title}</h2>
            <p className="text-sm text-slate-500">
              {holiday.bsDate || 'Date TBA'} · {holiday.adDate || 'Date TBA'} · {holiday.type} · {holiday.public ? 'public holiday' : 'conditional/regional'}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
