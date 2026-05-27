import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import ConverterPage from './pages/ConverterPage.jsx';
import RashifalPage from './pages/RashifalPage.jsx';
import RatesPage from './pages/RatesPage.jsx';
import HolidaysPage from './pages/HolidaysPage.jsx';
import NewsPage from './pages/NewsPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import RadioPage from './pages/RadioPage.jsx';
import WeatherPage from './pages/WeatherPage.jsx';
import AdminPage from './pages/AdminPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CalendarPage />} />
        <Route path="/converter" element={<ConverterPage />} />
        <Route path="/rashifal" element={<RashifalPage />} />
        <Route path="/rates" element={<RatesPage />} />
        <Route path="/holidays" element={<HolidaysPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPage />} />
        <Route path="/radio" element={<RadioPage />} />
        <Route path="/weather" element={<WeatherPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
