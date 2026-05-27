import { Router } from 'express';
import { adToBs, bsToAd, formatBsDate, getTithi } from '../services/dateService.js';
import { holidays } from '../services/sampleData.js';

export const converterRouter = Router();

converterRouter.get('/ad-to-bs', (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().slice(0, 10);
    const bs = adToBs(date);
    const matchedHolidays = holidays.filter((item) => item.adDate === date);
    res.json({ ad: date, bs, weekday: bs.weekday, tithi: getTithi(bs.day), holiday: matchedHolidays[0] || null, holidays: matchedHolidays });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

converterRouter.get('/bs-to-ad', (req, res) => {
  try {
    const { year, month, day } = req.query;
    if (!year || !month || !day) return res.status(400).json({ message: 'year, month and day are required' });
    const ad = bsToAd(year, month, day);
    const bs = adToBs(ad);
    const matchedHolidays = holidays.filter((item) => item.bsDate === formatBsDate(year, month, day));
    return res.json({ ad, bs, weekday: bs.weekday, tithi: getTithi(day), holiday: matchedHolidays[0] || null, holidays: matchedHolidays });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});
