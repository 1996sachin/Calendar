import axios from 'axios';
import { getCache, setCache } from './cache.js';
import { withRetry } from './retry.js';

export async function getWeather(city = 'Kathmandu') {
  const key = `weather:${city.toLowerCase()}`;
  const cached = getCache(key);
  if (cached) return cached;

  if (process.env.OPENWEATHER_API_KEY) {
    try {
      const response = await withRetry(() => axios.get('https://api.openweathermap.org/data/2.5/forecast', {
        timeout: 5000,
        params: { q: city, appid: process.env.OPENWEATHER_API_KEY, units: 'metric' }
      }));
      return setCache(key, normalizeWeather(city, response.data), 60 * 60 * 1000);
    } catch {
      return setCache(key, fallbackWeather(city), 20 * 60 * 1000);
    }
  }

  return setCache(key, fallbackWeather(city), 20 * 60 * 1000);
}

function normalizeWeather(city, data) {
  const daily = data.list.filter((_, index) => index % 8 === 0).slice(0, 7);
  return {
    city,
    current: { temp: daily[0]?.main?.temp, condition: daily[0]?.weather?.[0]?.main, humidity: daily[0]?.main?.humidity },
    forecast: daily.map((item) => ({ date: item.dt_txt.slice(0, 10), high: item.main.temp_max, low: item.main.temp_min, condition: item.weather[0].main }))
  };
}

function fallbackWeather(city) {
  return {
    city,
    current: { temp: 24, condition: 'Partly cloudy', humidity: 62 },
    forecast: Array.from({ length: 7 }, (_, index) => ({
      date: new Date(Date.now() + index * 86400000).toISOString().slice(0, 10),
      high: 24 + (index % 4),
      low: 14 + (index % 3),
      condition: ['Sunny', 'Cloudy', 'Light rain', 'Clear'][index % 4]
    }))
  };
}
