import Seo from '../components/Seo.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

export default function AdminPage() {
  const { data } = useApi(() => api.get('/admin/dashboard').then((r) => r.data), []);
  return (
    <>
      <Seo title="Admin Panel" description="Manage blog posts, holidays, radio stations, banners and rashifal." />
      <h1 className="mb-5 text-2xl font-bold">Admin Panel</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {data && Object.entries(data.counts).map(([key, value]) => <div key={key} className="panel rounded-md p-4"><p className="text-sm capitalize text-slate-500">{key.replace(/([A-Z])/g, ' $1')}</p><p className="mt-2 text-3xl font-bold">{value}</p></div>)}
      </div>
      <section className="panel mt-5 rounded-md p-5">
        <h2 className="font-bold">Management Modules</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {['Blog rich text editor', 'Holiday filters', 'Radio station manager', 'Banner manager', 'Rashifal editor'].map((item) => <div key={item} className="rounded-md bg-slate-50 p-3 text-sm dark:bg-slate-800">{item}</div>)}
        </div>
      </section>
    </>
  );
}
