import { BookOpenText, CalendarDays, CloudSun, Coins, Menu, Moon, Newspaper, Radio, Settings, Sun } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useState } from 'react';

const links = [
  ['/', 'Calendar', CalendarDays],
  ['/converter', 'Converter', CalendarDays],
  ['/rashifal', 'Rashifal', Sun],
  ['/rates', 'Rates', Coins],
  ['/holidays', 'Holidays', CalendarDays],
  ['/news', 'News', Newspaper],
  ['/blog', 'Blog', BookOpenText],
  ['/radio', 'Radio', Radio],
  ['/weather', 'Weather', CloudSun],
  ['/admin', 'Admin', Settings]
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-accent-600 font-bold text-white">DN</div>
            <div>
              <p className="text-lg font-bold leading-5">DailyNepal</p>
              <p className="text-xs text-slate-500">डेली नेपाल</p>
            </div>
          </NavLink>
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map(([to, label, Icon]) => <NavItem key={to} to={to} label={label} Icon={Icon} />)}
          </nav>
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost" onClick={toggleDark} aria-label="Toggle dark mode">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button className="btn btn-ghost lg:hidden" onClick={() => setOpen(!open)} aria-label="Open menu"><Menu size={18} /></button>
          </div>
        </div>
        {open && <nav className="grid gap-1 border-t border-slate-200 px-4 py-3 dark:border-slate-800 lg:hidden">{links.map(([to, label, Icon]) => <NavItem key={to} to={to} label={label} Icon={Icon} />)}</nav>}
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, label, Icon }) {
  return (
    <NavLink to={to} className={({ isActive }) => `btn ${isActive ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'}`}>
      <Icon size={16} />
      {label}
    </NavLink>
  );
}
