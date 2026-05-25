import { Router } from 'express';
import { blogPosts, holidays, radioStations, signs } from '../services/sampleData.js';

export const adminRouter = Router();

adminRouter.get('/dashboard', (_req, res) => {
  res.json({
    counts: {
      blogPosts: blogPosts.length,
      holidays: holidays.length,
      radioStations: radioStations.length,
      rashifalSigns: signs.length,
      banners: 3
    },
    jobs: ['forex', 'gold/silver', 'rashifal', 'weather cache']
  });
});
