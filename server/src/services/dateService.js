import { holidays } from './sampleData.js';

const bsEpoch = new Date(Date.UTC(2026, 3, 14));
const bsEpochParts = { year: 2083, month: 1, day: 1 };
export const bsMonths = ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
const bsMonthDays = [31, 32, 31, 31, 31, 31, 30, 29, 30, 29, 30, 30];
const supportedYear = 2083;
const supportedYearDays = bsMonthDays.reduce((total, days) => total + days, 0);
const nepaliDays = ['Aaitabar', 'Sombar', 'Mangalbar', 'Budhabar', 'Bihibar', 'Shukrabar', 'Shanibar'];

function daysBetween(a, b) {
  return Math.floor((Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate()) - Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate())) / 86400000);
}

export function adToBs(inputDate) {
  const date = new Date(`${inputDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    throw new Error('Invalid AD date');
  }
  let offset = daysBetween(date, bsEpoch);
  if (offset < 0 || offset >= supportedYearDays) {
    throw new Error('Only dates within BS 2083 are supported');
  }
  let year = bsEpochParts.year;
  let month = bsEpochParts.month;
  let day = bsEpochParts.day + offset;

  while (day > bsMonthDays[month - 1]) {
    day -= bsMonthDays[month - 1];
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
  while (day <= 0) {
    month -= 1;
    if (month < 1) {
      month = 12;
      year -= 1;
    }
    day += bsMonthDays[month - 1];
  }

  return { year, month, day, monthName: bsMonths[month - 1], weekday: nepaliDays[date.getUTCDay()] };
}

export function bsToAd(year, month, day) {
  year = Number(year);
  month = Number(month);
  day = Number(day);
  if (year !== supportedYear) {
    throw new Error('Only BS 2083 is supported');
  }
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1 || day > bsMonthDays[month - 1]) {
    throw new Error('Invalid BS date');
  }
  let offset = 0;
  for (let m = 1; m < month; m += 1) offset += bsMonthDays[m - 1];
  offset += day - bsEpochParts.day;
  const date = new Date(bsEpoch.getTime() + offset * 86400000);
  return date.toISOString().slice(0, 10);
}

export function getTithi(day) {
  const names = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Sasthi', 'Saptami', 'Ashtami', 'Nawami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima', 'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Sasthi', 'Saptami', 'Ashtami', 'Nawami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Aaunsi'];
  return names[(Number(day) - 1) % names.length];
}

export function buildMonth(year = 2083, month = 2) {
  year = Number(year);
  month = Number(month);
  if (year !== supportedYear || !Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error('Invalid BS year or month');
  }
  const totalDays = bsMonthDays[month - 1] || 30;
  return Array.from({ length: totalDays }, (_, index) => {
    const bsDay = index + 1;
    const adDate = bsToAd(year, month, bsDay);
    const date = new Date(`${adDate}T00:00:00Z`);
    const dayHolidays = holidays.filter((holiday) => holiday.bsDate === formatBsDate(year, month, bsDay));
    const publicHoliday = dayHolidays.find((holiday) => holiday.public);
    const holiday = publicHoliday || dayHolidays[0];
    return {
      bs: { year: Number(year), month: Number(month), day: bsDay, monthName: bsMonths[month - 1] },
      ad: adDate,
      weekday: nepaliDays[date.getUTCDay()],
      tithi: getTithi(bsDay),
      festival: holiday?.title || null,
      holidayType: holiday?.type || null,
      isPublicHoliday: holiday?.public || false,
      holidays: dayHolidays,
      panchang: {
        sunrise: '05:12',
        sunset: '18:52',
        nakshatra: ['Ashwini', 'Rohini', 'Mrigashira', 'Punarvasu'][bsDay % 4],
        yoga: ['Sukarma', 'Dhriti', 'Shoola', 'Ganda'][bsDay % 4]
      }
    };
  });
}

export function formatBsDate(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
