import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Seo from '../components/Seo.jsx';
import { ErrorBox, Loading } from '../components/State.jsx';
import { useApi } from '../hooks/useApi.js';
import { api } from '../services/api.js';

const months = ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];

export default function CalendarPage() {
  const [year, setYear] = useState(2083);
  const [month, setMonth] = useState(2);
  const [view, setView] = useState('bs');
  const [selected, setSelected] = useState(null);
  const { data, loading, error } = useApi(() => api.get(`/calendar?year=${year}&month=${month}&type=${view}`).then((r) => r.data), [year, month, view]);
  const days = Array.isArray(data?.days) ? data.days : [];
  const invalidData = data && !Array.isArray(data.days);
  const todayAd = new Date().toISOString().slice(0, 10);
  const blanks = useMemo(() => days[0] ? new Date(`${days[0].ad}T00:00:00Z`).getUTCDay() : 0, [days]);

  function moveMonth(delta) {
    const next = month + delta;
    if (next < 1) {
      return;
    }
    if (next > 12) {
      return;
    }
    setMonth(next);
  }

  function goToday() {
    if (!data?.today) return;
    setYear(data.today.year);
    setMonth(data.today.month);
  }

  return (
    <>
      <Seo title="Calendar" description="Nepali Bikram Sambat calendar with tithi, panchang, holidays and festivals." />
      <section className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold">Nepali Calendar</h1>
          <p className="text-sm text-slate-500">Bikram Sambat, Gregorian dates, tithi, panchang, festivals and holidays.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-ghost disabled:opacity-50" disabled={month === 1} onClick={() => moveMonth(-1)}><ChevronLeft size={16} />Prev</button>
          <div className="panel rounded-md px-4 py-2 font-semibold">{months[month - 1]} {year}</div>
          <button className="btn btn-ghost disabled:opacity-50" disabled={month === 12} onClick={() => moveMonth(1)}>Next<ChevronRight size={16} /></button>
          <button className="btn btn-ghost" onClick={goToday}>Today</button>
          <button className="btn btn-primary" onClick={() => setView(view === 'bs' ? 'ad' : 'bs')}>{view === 'bs' ? 'BS View' : 'AD View'}</button>
        </div>
      </section>
      {loading && <Loading label="Loading calendar" />}
      {error && <ErrorBox error={error} />}
      {invalidData && <ErrorBox error="Calendar data was not returned in the expected format. Check the API base URL and server route." />}
      {data && !invalidData && (
        <div className="panel overflow-hidden rounded-md">
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-100 text-center text-xs font-semibold uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <div className="p-3" key={day}>{day}</div>)}
          </div>
          <div className="grid grid-cols-7 overflow-x-auto">
            {Array.from({ length: blanks }).map((_, i) => <div key={`b-${i}`} className="min-h-24 border-b border-r border-slate-100 dark:border-slate-800" />)}
            {days.map((day) => {
              const today = day.ad === todayAd;
              return (
                <button key={day.ad} onClick={() => setSelected(day)} className={`min-h-24 border-b border-r border-slate-100 p-2 text-left transition hover:bg-brand-50 dark:border-slate-800 dark:hover:bg-slate-800 ${today ? 'bg-emerald-50 dark:bg-emerald-950/40' : ''}`}>
                  <div className="flex items-start justify-between gap-2">
                    <span className={`grid h-8 w-8 place-items-center rounded-md text-lg font-bold ${today ? 'bg-brand-600 text-white' : ''}`}>{view === 'bs' ? day.bs.day : new Date(`${day.ad}T00:00:00Z`).getUTCDate()}</span>
                    <span className="text-xs text-slate-400">{view === 'bs' ? day.ad.slice(5) : `${day.bs.month}/${day.bs.day}`}</span>
                  </div>
                  <p className="mt-2 truncate text-xs text-slate-500">{day.tithi}</p>
                  {day.holidays?.length > 0 && <p className="mt-1 truncate text-xs font-semibold text-accent-600">{day.holidays.map((holiday) => holiday.title).join(', ')}</p>}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {selected && <DateModal day={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

function DateModal({ day, onClose }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
      <div className="panel w-full max-w-lg rounded-md p-5">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold">{day.bs.monthName} {day.bs.day}, {day.bs.year}</h2>
            <p className="text-sm text-slate-500">{day.ad} · {day.weekday}</p>
          </div>
          <button className="btn btn-ghost" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <Info label="Tithi" value={day.tithi} />
          <Info label="Festival" value={day.holidays?.map((holiday) => holiday.title).join(', ') || day.festival || 'None'} />
          <Info label="Public Holiday" value={day.isPublicHoliday ? 'Yes' : 'No'} />
          <Info label="Sunrise" value={day.panchang.sunrise} />
          <Info label="Sunset" value={day.panchang.sunset} />
          <Info label="Nakshatra" value={day.panchang.nakshatra} />
          <Info label="Yoga" value={day.panchang.yoga} />
        </dl>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return <div className="rounded-md bg-slate-50 p-3 dark:bg-slate-800"><dt className="text-xs text-slate-500">{label}</dt><dd className="font-semibold">{value}</dd></div>;
}
