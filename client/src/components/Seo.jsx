import { Helmet } from 'react-helmet-async';

export default function Seo({ title, description }) {
  return (
    <Helmet>
      <title>{title ? `${title} | DailyNepal` : 'DailyNepal'}</title>
      <meta name="description" content={description || 'Nepali calendar, date converter, rashifal, forex, holidays, radio, weather, news and blog.'} />
      <meta property="og:title" content={title || 'DailyNepal'} />
      <meta property="og:description" content={description || 'Modern Nepali calendar and daily information portal.'} />
    </Helmet>
  );
}
