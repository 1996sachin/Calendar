import { Search } from 'lucide-react';
import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { ErrorBox, Loading } from '../components/State.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

export default function WeatherPage() {
  const [city, setCity] = useState('Kathmandu');
  const [query, setQuery] = useState('Kathmandu');
  const { data, loading, error } = useApi(() => api.get(`/weather?city=${encodeURIComponent(city)}`).then((r) => r.data), [city]);
  return (
    <>
      <Seo title="Weather Forecast" description="Current weather and seven-day forecast for Kathmandu and searched cities." />
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold">Weather</h1>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setCity(query); }}>
          <input className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search city" />
          <button className="btn btn-primary"><Search size={16} />Search</button>
        </form>
      </div>
      {loading && <Loading label="Loading weather" />}
      {error && <ErrorBox error={error} />}
      {data && <section className="panel rounded-md p-5"><h2 className="text-xl font-bold">{data.city}</h2><p className="mt-2 text-4xl font-bold">{data.current.temp}°C</p><p className="text-slate-500">{data.current.condition} · Humidity {data.current.humidity}%</p><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">{data.forecast.map((day) => <div key={day.date} className="rounded-md bg-slate-50 p-3 dark:bg-slate-800"><p className="text-xs text-slate-500">{day.date}</p><p className="font-bold">{day.high}° / {day.low}°</p><p className="text-sm">{day.condition}</p></div>)}</div></section>}
    </>
  );
}
