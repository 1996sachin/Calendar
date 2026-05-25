import { Router } from 'express';
import { adToBs, bsToAd, getTithi } from '../services/dateService.js';
import { holidays } from '../services/sampleData.js';

export const converterRouter = Router();

converterRouter.get('/ad-to-bs', (req, res) => {
  const date = req.query.date || new Date().toISOString().slice(0, 10);
  const bs = adToBs(date);
  res.json({ ad: date, bs, weekday: bs.weekday, tithi: getTithi(bs.day), holiday: holidays.find((item) => item.adDate === date) || null });
});

converterRouter.get('/bs-to-ad', (req, res) => {
  const { year, month, day } = req.query;
  if (!year || !month || !day) return res.status(400).json({ message: 'year, month and day are required' });
  const ad = bsToAd(year, month, day);
  const bs = adToBs(ad);
  return res.json({ ad, bs, weekday: bs.weekday, tithi: getTithi(day), holiday: holidays.find((item) => item.bsDate === `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`) || null });
});
