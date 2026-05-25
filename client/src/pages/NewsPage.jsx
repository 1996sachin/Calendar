import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

const categories = ['politics', 'sports', 'business', 'entertainment', 'technology'];

export default function NewsPage() {
  const [category, setCategory] = useState('politics');
  const { data } = useApi(() => api.get(`/news?category=${category}`).then((r) => r.data), [category]);
  return (
    <>
      <Seo title="Nepal News" description="Latest Nepal news across politics, sports, business, entertainment and technology." />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">News</h1>
        <div className="flex flex-wrap gap-2">{categories.map((cat) => <button key={cat} className={`btn ${category === cat ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setCategory(cat)}>{cat}</button>)}</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {data?.map((item) => <article key={item.id} className="panel rounded-md p-5"><p className="text-xs font-semibold uppercase text-brand-600">{item.category}</p><h2 className="mt-2 text-lg font-bold">{item.title}</h2><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.summary}</p><p className="mt-4 text-xs text-slate-500">{item.source}</p></article>)}
      </div>
    </>
  );
}
