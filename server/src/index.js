import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { calendarRouter } from './routes/calendar.js';
import { converterRouter } from './routes/converter.js';
import { rashifalRouter } from './routes/rashifal.js';
import { ratesRouter } from './routes/rates.js';
import { holidaysRouter } from './routes/holidays.js';
import { newsRouter } from './routes/news.js';
import { blogRouter } from './routes/blog.js';
import { radioRouter } from './routes/radio.js';
import { weatherRouter } from './routes/weather.js';
import { adminRouter } from './routes/admin.js';
import { startSchedulers } from './services/scheduler.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

app.get('/api', (_req, res) => res.json({
  ok: true,
  name: 'DailyNepal API',
  endpoints: [
    '/api/health',
    '/api/calendar',
    '/api/converter',
    '/api/rashifal',
    '/api/rates',
    '/api/holidays',
    '/api/news',
    '/api/blog',
    '/api/radio',
    '/api/weather',
    '/api/admin'
  ]
}));
app.get('/api/health', (_req, res) => res.json({ ok: true, name: 'DailyNepal API' }));
app.use('/api/calendar', calendarRouter);
app.use('/api/converter', converterRouter);
app.use('/api/rashifal', rashifalRouter);
app.use('/api/rates', ratesRouter);
app.use('/api/holidays', holidaysRouter);
app.use('/api/news', newsRouter);
app.use('/api/blog', blogRouter);
app.use('/api/radio', radioRouter);
app.use('/api/weather', weatherRouter);
app.use('/api/admin', adminRouter);

app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

app.listen(port, () => {
  startSchedulers();
  console.log(`DailyNepal API running on http://localhost:${port}/api`);
});
