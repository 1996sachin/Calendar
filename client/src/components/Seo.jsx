import { Helmet } from 'react-helmet-async';

export default function Seo({ title, description }) {
  return (
    <Helmet>
      <title>{title ? `${title} | Nepali Patro` : 'Nepali Patro'}</title>
      <meta name="description" content={description || 'Nepali calendar, date converter, rashifal, forex, holidays, radio, weather, news and blog.'} />
      <meta property="og:title" content={title || 'Nepali Patro'} />
      <meta property="og:description" content={description || 'Modern Nepali calendar and daily information portal.'} />
    </Helmet>
  );
}
