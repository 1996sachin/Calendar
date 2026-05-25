import { Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import Seo from '../components/Seo.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

export default function RadioPage() {
  const { data } = useApi(() => api.get('/radio').then((r) => r.data), []);
  const audioRef = useRef(new Audio());
  const [playing, setPlaying] = useState(null);

  function toggle(station) {
    if (playing === station.id) {
      audioRef.current.pause();
      setPlaying(null);
      return;
    }
    audioRef.current.src = station.streamUrl;
    audioRef.current.play().catch(() => {});
    setPlaying(station.id);
  }

  return (
    <>
      <Seo title="Nepali FM Radio" description="Live online Nepali FM radio streaming with station controls." />
      <h1 className="mb-5 text-2xl font-bold">Radio</h1>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data?.map((station) => <article key={station.id} className="panel flex items-center gap-4 rounded-md p-4"><img className="h-16 w-16 rounded-md object-cover" src={station.logoUrl} alt="" /><div className="min-w-0 flex-1"><h2 className="truncate font-bold">{station.name}</h2><p className="text-sm text-slate-500">{station.city}</p></div><button className="btn btn-primary" onClick={() => toggle(station)}>{playing === station.id ? <Pause size={18} /> : <Play size={18} />}</button></article>)}
      </div>
    </>
  );
}
