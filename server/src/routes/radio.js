import { Router } from 'express';
import { radioStations } from '../services/sampleData.js';

export const radioRouter = Router();

radioRouter.get('/', (_req, res) => res.json(radioStations));
