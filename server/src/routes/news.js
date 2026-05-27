import { Router } from 'express';
import { getNews } from '../services/newsService.js';

export const newsRouter = Router();

newsRouter.get('/', async (req, res, next) => {
  try {
    const category = req.query.category;
    const newsItems = await getNews(category);
    res.json(newsItems);
  } catch (error) {
    next(error);
  }
});
