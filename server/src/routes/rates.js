import { Router } from 'express';
import { getForexRates, getMetalRates } from '../services/ratesService.js';

export const ratesRouter = Router();

ratesRouter.get('/forex', async (_req, res, next) => {
  try {
    res.json(await getForexRates());
  } catch (error) {
    next(error);
  }
});

ratesRouter.get('/metals', async (_req, res, next) => {
  try {
    res.json(await getMetalRates());
  } catch (error) {
    next(error);
  }
});
