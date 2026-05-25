const bsEpoch = new Date(Date.UTC(2026, 3, 14));
const bsEpochParts = { year: 2083, month: 1, day: 1 };
export const bsMonths = ['Baisakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'];
const bsMonthDays = [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30];
const nepaliDays = ['Aaitabar', 'Sombar', 'Mangalbar', 'Budhabar', 'Bihibar', 'Shukrabar', 'Shanibar'];

function daysBetween(a, b) {
  return Math.floor((Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate()) - Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate())) / 86400000);
}

export function adToBs(inputDate) {
  const date = new Date(`${inputDate}T00:00:00Z`);
  let offset = daysBetween(date, bsEpoch);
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
  let offset = 0;
  for (let y = bsEpochParts.year; y < Number(year); y += 1) offset += bsMonthDays.reduce((a, b) => a + b, 0);
  for (let m = 1; m < Number(month); m += 1) offset += bsMonthDays[m - 1];
  offset += Number(day) - bsEpochParts.day;
  const date = new Date(bsEpoch.getTime() + offset * 86400000);
  return date.toISOString().slice(0, 10);
}

export function getTithi(day) {
  const names = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Sasthi', 'Saptami', 'Ashtami', 'Nawami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima', 'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Sasthi', 'Saptami', 'Ashtami', 'Nawami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Aaunsi'];
  return names[(Number(day) - 1) % names.length];
}

export function buildMonth(year = 2083, month = 2) {
  const totalDays = bsMonthDays[month - 1] || 30;
  return Array.from({ length: totalDays }, (_, index) => {
    const bsDay = index + 1;
    const adDate = bsToAd(year, month, bsDay);
    const date = new Date(`${adDate}T00:00:00Z`);
    const holiday = sampleHolidayFor(month, bsDay);
    return {
      bs: { year: Number(year), month: Number(month), day: bsDay, monthName: bsMonths[month - 1] },
      ad: adDate,
      weekday: nepaliDays[date.getUTCDay()],
      tithi: getTithi(bsDay),
      festival: holiday?.title || null,
      holidayType: holiday?.type || null,
      isPublicHoliday: holiday?.public || false,
      panchang: {
        sunrise: '05:12',
        sunset: '18:52',
        nakshatra: ['Ashwini', 'Rohini', 'Mrigashira', 'Punarvasu'][bsDay % 4],
        yoga: ['Sukarma', 'Dhriti', 'Shoola', 'Ganda'][bsDay % 4]
      }
    };
  });
}

function sampleHolidayFor(month, day) {
  const key = `${month}-${day}`;
  return {
    '1-1': { title: 'Nepali New Year', type: 'national', public: true },
    '1-11': { title: 'Loktantra Diwas', type: 'national', public: true },
    '2-15': { title: 'Ganatantra Diwas', type: 'national', public: true },
    '6-3': { title: 'Constitution Day', type: 'national', public: true },
    '7-1': { title: 'Dashain Ghatasthapana', type: 'festival', public: true },
    '8-1': { title: 'Tihar', type: 'festival', public: true }
  }[key];
}
