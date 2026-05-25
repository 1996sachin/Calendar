export function Loading({ label = 'Loading' }) {
  return <div className="panel rounded-md p-6 text-sm text-slate-500">{label}...</div>;
}

export function ErrorBox({ error }) {
  return <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">{error}</div>;
}
