import axios from 'axios';
import { getCache, setCache } from './cache.js';
import { withRetry } from './retry.js';

const fallbackForex = {
  date: new Date().toISOString().slice(0, 10),
  source: 'Sample fallback; configure NRB provider for live data',
  rates: [
    { currency: 'USD', unit: 1, buying: 132.88, selling: 133.48 },
    { currency: 'EUR', unit: 1, buying: 144.2, selling: 144.85 },
    { currency: 'GBP', unit: 1, buying: 169.35, selling: 170.12 },
    { currency: 'INR', unit: 100, buying: 160, selling: 160.15 },
    { currency: 'AED', unit: 1, buying: 36.18, selling: 36.35 },
    { currency: 'AUD', unit: 1, buying: 87.42, selling: 87.82 },
    { currency: 'CAD', unit: 1, buying: 97.64, selling: 98.08 },
    { currency: 'JPY', unit: 10, buying: 9.22, selling: 9.27 }
  ]
};

export async function getForexRates() {
  const cached = getCache('forex');
  if (cached) return cached;
  try {
    const response = await withRetry(() => axios.get('https://www.nrb.org.np/api/forex/v1/rates', { timeout: 5000 }));
    const payload = response.data;
    return setCache('forex', normalizeNrb(payload), 24 * 60 * 60 * 1000);
  } catch {
    return setCache('forex', fallbackForex, 30 * 60 * 1000);
  }
}

function normalizeNrb(payload) {
  const rateSet = payload?.data?.payload?.[0]?.rates || [];
  const wanted = new Set(['USD', 'EUR', 'GBP', 'INR', 'AED', 'AUD', 'CAD', 'JPY']);
  return {
    date: payload?.data?.payload?.[0]?.date || fallbackForex.date,
    source: 'Nepal Rastra Bank',
    rates: rateSet.filter((item) => wanted.has(item.currency?.iso3)).map((item) => ({
      currency: item.currency.iso3,
      unit: item.currency.unit,
      buying: Number(item.buy),
      selling: Number(item.sell)
    }))
  };
}

export async function getMetalRates() {
  return setCache('metals', {
    date: new Date().toISOString().slice(0, 10),
    source: 'Sample fallback; plug in FENEGOSIDA feed or admin update',
    hallmarkGold: 142000,
    tejabiGold: 141300,
    silver: 1850
  }, 24 * 60 * 60 * 1000);
}
