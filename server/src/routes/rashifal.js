import { Router } from 'express';
import { signs } from '../services/sampleData.js';

export const rashifalRouter = Router();

rashifalRouter.get('/', (req, res) => {
  const period = req.query.period || 'daily';
  res.json(signs.map((sign, index) => ({
    sign,
    period,
    content: `${sign.toUpperCase()} ${period} rashifal: Focus on clear communication, practical decisions, and steady progress today.`,
    luckyColor: ['red', 'green', 'blue', 'yellow'][index % 4],
    luckyNumber: (index + 3) % 9 + 1
  })));
});
