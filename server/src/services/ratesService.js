import axios from 'axios';
import { getCache, setCache } from './cache.js';
import { withRetry } from './retry.js';
import { adToBs, formatBsDate } from './dateService.js';

function currentBsDate() {
  try {
    const bs = adToBs(new Date().toISOString().slice(0, 10));
    return formatBsDate(bs.year, bs.month, bs.day);
  } catch {
    return null;
  }
}

const fallbackForex = {
  date: new Date().toISOString().slice(0, 10),
  bsDate: currentBsDate(),
  source: 'Sample fallback; configure NRB provider for live data',
  rates: [
    { currency: 'USD', unit: 1, buying: 151.41, selling: 152.01 },
    { currency: 'EUR', unit: 1, buying: 174.27, selling: 174.96 },
    { currency: 'GBP', unit: 1, buying: 200.76, selling: 201.56 },
    { currency: 'INR', unit: 100, buying: 160, selling: 160.15 },
    { currency: 'AED', unit: 1, buying: 41.22, selling: 41.38 },
    { currency: 'AUD', unit: 1, buying: 104.06, selling: 104.48 },
    { currency: 'CAD', unit: 1, buying: 108.97, selling: 109.40 },
    { currency: 'JPY', unit: 10, buying: 9.44, selling: 9.48 }
  ]
};

export async function getForexRates() {
  const cached = getCache('forex');
  if (cached) return cached;
  try {
    const today = new Date().toISOString().slice(0, 10);
    const response = await withRetry(() => axios.get('https://www.nrb.org.np/api/forex/v1/rates', {
      timeout: 5000,
      params: { page: 1, per_page: 1, from: today, to: today }
    }));
    const payload = response.data;
    const normalized = normalizeNrb(payload);
    return setCache('forex', normalized.rates.length ? normalized : fallbackForex, 24 * 60 * 60 * 1000);
  } catch {
    return setCache('forex', fallbackForex, 30 * 60 * 1000);
  }
}

function normalizeNrb(payload) {
  const rateSet = payload?.data?.payload?.[0]?.rates || [];
  const wanted = new Set(['USD', 'EUR', 'GBP', 'INR', 'AED', 'AUD', 'CAD', 'JPY']);
  return {
    date: payload?.data?.payload?.[0]?.date || fallbackForex.date,
    bsDate: currentBsDate(),
    source: 'Nepal Rastra Bank',
    rates: rateSet.filter((item) => wanted.has(item.currency?.iso3 || item.currency?.ISO3)).map((item) => ({
      currency: item.currency.iso3 || item.currency.ISO3,
      unit: item.currency.unit,
      buying: Number(item.buy),
      selling: Number(item.sell)
    }))
  };
}

export async function getMetalRates() {
  return setCache('metals', {
    date: new Date().toISOString().slice(0, 10),
    bsDate: currentBsDate(),
    source: 'Sample fallback; plug in FENEGOSIDA feed or admin update',
    hallmarkGold: 142000,
    tejabiGold: 141300,
    silver: 1850
  }, 24 * 60 * 60 * 1000);
}
