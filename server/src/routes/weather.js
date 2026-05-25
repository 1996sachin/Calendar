import { Router } from 'express';
import { getWeather } from '../services/weatherService.js';

export const weatherRouter = Router();

weatherRouter.get('/', async (req, res, next) => {
  try {
    res.json(await getWeather(req.query.city || 'Kathmandu'));
  } catch (error) {
    next(error);
  }
});
