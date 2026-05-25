import { Router } from 'express';
import { holidays } from '../services/sampleData.js';

export const holidaysRouter = Router();

holidaysRouter.get('/', (req, res) => {
  const type = req.query.type;
  res.json(type ? holidays.filter((holiday) => holiday.type === type || (type === 'public' && holiday.public)) : holidays);
});
