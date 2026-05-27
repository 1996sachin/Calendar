import { Router } from 'express';
import { rashifalEntries } from '../services/sampleData.js';

export const rashifalRouter = Router();

rashifalRouter.get('/', (req, res) => {
  const period = req.query.period || 'daily';
  res.json(rashifalEntries.filter((item) => item.period === period));
});
