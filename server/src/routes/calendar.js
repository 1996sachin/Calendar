import { Router } from 'express';
import { adToBs, buildMonth } from '../services/dateService.js';
import { holidays } from '../services/sampleData.js';

export const calendarRouter = Router();

calendarRouter.get('/', (req, res) => {
  try {
    const todayAd = new Date().toISOString().slice(0, 10);
    const todayBs = adToBs(todayAd);
    const year = Number(req.query.year || todayBs.year);
    const month = Number(req.query.month || todayBs.month);
    res.json({ year, month, today: { ...todayBs, ad: todayAd }, view: req.query.type || 'bs', days: buildMonth(year, month) });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

calendarRouter.get('/day/:date', (req, res) => {
  try {
    const bs = adToBs(req.params.date);
    const day = buildMonth(bs.year, bs.month).find((item) => item.bs.day === bs.day);
    res.json({ ...day, holidays: holidays.filter((holiday) => holiday.adDate === req.params.date) });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
