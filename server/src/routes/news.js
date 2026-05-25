import { Router } from 'express';
import { news } from '../services/sampleData.js';

export const newsRouter = Router();

newsRouter.get('/', (req, res) => {
  const category = req.query.category;
  res.json(category ? news.filter((item) => item.category === category) : news);
});
