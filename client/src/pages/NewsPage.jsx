import { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import Seo from '../components/Seo.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

const categories = ['politics', 'sports', 'business', 'entertainment', 'technology'];

export default function NewsPage() {
  const [category, setCategory] = useState('politics');
  const [selected, setSelected] = useState(null);
  const { data } = useApi(() => api.get(`/news?category=${category}`).then((r) => r.data), [category]);

  return (
    <>
      <Seo title="Nepal News" description="Latest Nepal news across politics, sports, business, entertainment and technology." />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">News</h1>
        <div className="flex flex-wrap gap-2">{categories.map((cat) => <button key={cat} className={`btn ${category === cat ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setCategory(cat)}>{cat}</button>)}</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {data?.map((item) => (
          <article 
            key={item.id} 
            className="panel cursor-pointer rounded-md p-5 transition hover:shadow-md dark:hover:bg-slate-800"
            onClick={() => setSelected(item)}
          >
            <h2 className="mt-2 text-lg font-bold">{item.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{item.summary}</p>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs text-slate-500">{item.source}</p>
              <button className="text-xs font-semibold text-brand-600 hover:underline">Read more</button>
            </div>
          </article>
        ))}
      </div>
      {selected && <NewsModal item={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

function NewsModal({ item, onClose }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
      <div className="panel w-full max-w-2xl rounded-md p-6">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="mt-1 text-2xl font-bold">{item.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{item.source} · {item.published_at ? new Date(item.published_at).toLocaleDateString() : 'Recent'}</p>
          </div>
          <button className="btn btn-ghost" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <div className="mt-4 text-slate-700 dark:text-slate-200">
          <p className="text-base leading-relaxed">{item.summary}</p>
          {item.content && (
             <p className="mt-4 text-base leading-relaxed">{item.content.replace(/\[\+\d+ chars\]$/, '')}</p>
          )}
        </div>
        <div className="mt-8 flex justify-end gap-3">
          <button className="btn btn-ghost" onClick={onClose}>Close</button>
          {item.url && (
            <a 
              href={item.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary flex items-center gap-2"
            >
              Read full story at source <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
