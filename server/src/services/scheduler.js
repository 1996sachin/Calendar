import cron from 'node-cron';
import { getForexRates, getMetalRates } from './ratesService.js';
import { getWeather } from './weatherService.js';
import { getNews } from './newsService.js';

export function startSchedulers() {
  cron.schedule('0 6 * * *', async () => {
    await Promise.allSettled([
      getForexRates(),
      getMetalRates(),
      getWeather('Kathmandu'),
      getNews()
    ]);
    console.log('Morning cache refresh finished');
  });
}
