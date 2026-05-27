import { Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import Seo from '../components/Seo.jsx';
import { ErrorBox, Loading } from '../components/State.jsx';
import { api } from '../services/api.js';

const tabs = ['blog', 'holidays', 'radio', 'rashifal', 'banners'];

const emptyForms = {
  blog: { title: '', category: 'calendar', excerpt: '', content: '<p></p>', metaTitle: '', metaDescription: '' },
  holidays: { title: '', type: 'public', bsDate: '', adDate: '', public: true },
  radio: { name: '', city: 'Kathmandu', logoUrl: '', streamUrl: '', active: true },
  rashifal: { sign: 'mesh', period: 'daily', content: '' },
  banners: { title: '', imageUrl: '', linkUrl: '', placement: 'home', active: true }
};

export default function AdminPage() {
  const [tab, setTab] = useState('blog');
  const [dashboard, setDashboard] = useState(null);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForms.blog);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load(nextTab = tab) {
    setLoading(true);
    setError('');
    try {
      const [dashboardResponse, itemsResponse] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get(`/admin/${nextTab}`)
      ]);
      setDashboard(dashboardResponse.data);
      setItems(itemsResponse.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setForm(emptyForms[tab]);
    load(tab);
  }, [tab]);

  async function save(e) {
    e.preventDefault();
    await api.post(`/admin/${tab}`, form);
    setForm(emptyForms[tab]);
    await load(tab);
  }

  async function remove(id) {
    await api.delete(`/admin/${tab}/${id}`);
    await load(tab);
  }

  return (
    <>
      <Seo title="Admin Panel" description="Manage blog posts, holidays, radio stations, banners and rashifal." />
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <div className="flex flex-wrap gap-2">
          {tabs.map((name) => <button key={name} className={`btn ${tab === name ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab(name)}>{name}</button>)}
        </div>
      </div>

      {dashboard && (
        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(dashboard.counts).map(([key, value]) => <div key={key} className="panel rounded-md p-4"><p className="text-sm capitalize text-slate-500">{key.replace(/([A-Z])/g, ' $1')}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>)}
        </div>
      )}

      {error && <ErrorBox error={error} />}
      {loading && <Loading label="Loading admin data" />}

      <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
        <FormPanel tab={tab} form={form} setForm={setForm} onSubmit={save} />
        <section className="panel rounded-md p-5">
          <h2 className="mb-4 font-bold capitalize">{tab}</h2>
          <div className="grid gap-3">
            {items.map((item) => (
              <article key={item.id || `${item.sign}-${item.period}`} className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">{item.title || item.name || item.sign}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-500">{item.excerpt || item.content || item.streamUrl || item.bsDate || item.imageUrl}</p>
                  </div>
                  {item.id && <button className="btn btn-ghost" aria-label="Delete" onClick={() => remove(item.id)}><Trash2 size={16} /></button>}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function FormPanel({ tab, form, setForm, onSubmit }) {
  return (
    <form className="panel rounded-md p-5" onSubmit={onSubmit}>
      <h2 className="mb-4 font-bold capitalize">Create {tab}</h2>
      {Object.entries(form).map(([key, value]) => (
        <label key={key} className="mb-3 block text-sm">
          <span className="mb-1 block capitalize text-slate-500">{key.replace(/([A-Z])/g, ' $1')}</span>
          {key === 'content' ? (
            <textarea className="input min-h-28 w-full" value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          ) : typeof value === 'boolean' ? (
            <input type="checkbox" checked={value} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} />
          ) : (
            <input className="input w-full" value={value} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          )}
        </label>
      ))}
      <button className="btn btn-primary w-full"><Save size={16} />Save</button>
    </form>
  );
}
