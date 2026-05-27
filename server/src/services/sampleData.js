export const signs = ['mesh', 'brish', 'mithun', 'karkat', 'singha', 'kanya', 'tula', 'brischik', 'dhanu', 'makar', 'kumbha', 'meen'];

export const holidays = [
  { id: 1, title: 'Nepali New Year', type: 'national', bsDate: '2083-01-01', adDate: '2026-04-14', public: true },
  { id: 2, title: 'International Workers Day / Buddha Jayanti / Ubhauli Parwa', type: 'public', bsDate: '2083-01-18', adDate: '2026-05-01', public: true },
  { id: 3, title: 'National Republic Day', type: 'national', bsDate: '2083-02-15', adDate: '2026-05-29', public: true },
  { id: 4, title: 'Janai Purnima / Rakshabandhan', type: 'festival', bsDate: '2083-05-12', adDate: '2026-08-28', public: true },
  { id: 5, title: 'Gai Jatra (Kathmandu Valley)', type: 'regional', bsDate: '2083-05-13', adDate: '2026-08-29', public: false },
  { id: 6, title: 'Shree Krishna Janmashtami / Gaura Parba', type: 'festival', bsDate: '2083-05-19', adDate: '2026-09-04', public: true },
  { id: 7, title: 'Haritalika Teej (Women)', type: 'optional', bsDate: '2083-05-29', adDate: '2026-09-14', public: false },
  { id: 8, title: 'Constitution Day', type: 'national', bsDate: '2083-06-03', adDate: '2026-09-19', public: true },
  { id: 9, title: 'Indra Jatra (Kathmandu Valley)', type: 'regional', bsDate: '2083-06-09', adDate: '2026-09-25', public: false },
  { id: 10, title: 'Jitiya Parwa', type: 'optional', bsDate: '2083-06-18', adDate: '2026-10-04', public: false },
  { id: 11, title: 'Ghatasthapana', type: 'festival', bsDate: '2083-06-25', adDate: '2026-10-11', public: true },
  { id: 12, title: 'Phulpati (Dashain)', type: 'festival', bsDate: '2083-06-31', adDate: '2026-10-17', public: true },
  { id: 13, title: 'Maha Ashtami (Dashain)', type: 'festival', bsDate: '2083-07-01', adDate: '2026-10-18', public: true },
  { id: 14, title: 'Ashtami (Dashain)', type: 'festival', bsDate: '2083-07-02', adDate: '2026-10-19', public: true },
  { id: 15, title: 'Maha Navami (Dashain)', type: 'festival', bsDate: '2083-07-03', adDate: '2026-10-20', public: true },
  { id: 16, title: 'Bijaya Dashami (Dashain)', type: 'festival', bsDate: '2083-07-04', adDate: '2026-10-21', public: true },
  { id: 17, title: 'Ekadashi (Dashain)', type: 'festival', bsDate: '2083-07-05', adDate: '2026-10-22', public: true },
  { id: 18, title: 'Dwadashi (Dashain)', type: 'festival', bsDate: '2083-07-06', adDate: '2026-10-23', public: true },
  { id: 19, title: 'Laxmi Puja (Tihar)', type: 'festival', bsDate: '2083-07-22', adDate: '2026-11-08', public: true },
  { id: 20, title: 'Gai Tihar (Tihar)', type: 'festival', bsDate: '2083-07-23', adDate: '2026-11-09', public: true },
  { id: 21, title: 'Mha Puja / Govardhan Puja', type: 'festival', bsDate: '2083-07-24', adDate: '2026-11-10', public: true },
  { id: 22, title: 'Bhai Tika / Kija Puja', type: 'festival', bsDate: '2083-07-25', adDate: '2026-11-11', public: true },
  { id: 23, title: 'Tihar Bida', type: 'festival', bsDate: '2083-07-26', adDate: '2026-11-12', public: true },
  { id: 24, title: 'Phalgunanda Jayanti', type: 'optional', bsDate: '2083-07-25', adDate: '2026-11-11', public: false },
  { id: 25, title: 'Chhath Parwa', type: 'festival', bsDate: '2083-07-29', adDate: '2026-11-15', public: true },
  { id: 26, title: 'International Day of Persons with Disabilities', type: 'optional', bsDate: '2083-08-17', adDate: '2026-12-03', public: false },
  { id: 27, title: 'Dhanya Purnima / Udhauli Parba / Yomari Punhi / Jyapu Dibas', type: 'festival', bsDate: '2083-09-09', adDate: '2026-12-24', public: true },
  { id: 28, title: 'Christmas Day', type: 'optional', bsDate: '2083-09-10', adDate: '2026-12-25', public: false },
  { id: 29, title: 'Tamu Lhosar', type: 'festival', bsDate: '2083-09-15', adDate: '2026-12-30', public: true },
  { id: 30, title: 'Prithvi Jayanti / National Unity Day', type: 'national', bsDate: '2083-09-27', adDate: '2027-01-11', public: true },
  { id: 31, title: 'Maghi Parwa / Maghe Sankranti', type: 'festival', bsDate: '2083-10-01', adDate: '2027-01-15', public: true },
  { id: 32, title: 'Martyrs Day', type: 'national', bsDate: '2083-10-16', adDate: '2027-01-30', public: true },
  { id: 33, title: 'Sonam Lhosar', type: 'festival', bsDate: '2083-10-24', adDate: '2027-02-07', public: true },
  { id: 34, title: 'National Democracy Day', type: 'national', bsDate: '2083-11-07', adDate: '2027-02-19', public: true },
  { id: 35, title: 'Maha Shivaratri', type: 'festival', bsDate: '2083-11-22', adDate: '2027-03-06', public: true },
  { id: 36, title: 'International Women’s Day', type: 'optional', bsDate: '2083-11-24', adDate: '2027-03-08', public: false },
  { id: 37, title: 'Gyalpo Lhosar', type: 'festival', bsDate: '2083-11-25', adDate: '2027-03-09', public: true },
  { id: 38, title: 'Fagu Purnima / Holi (Hilly and Mountain Districts)', type: 'festival', bsDate: '2083-12-07', adDate: '2027-03-21', public: true },
  { id: 39, title: 'Fagu Purnima / Holi (Terai Districts)', type: 'regional', bsDate: '2083-12-08', adDate: '2027-03-22', public: false },
  { id: 40, title: 'Ghode Jatra (Kathmandu Valley)', type: 'regional', bsDate: '2083-12-23', adDate: '2027-04-06', public: false },
  { id: 41, title: 'Bhoto Jatra (date declared by government)', type: 'regional', bsDate: null, adDate: null, public: false },
  { id: 42, title: 'Eid ul-Fitr (date declared by government)', type: 'optional', bsDate: null, adDate: null, public: false },
  { id: 43, title: 'Eid ul-Adha / Bakr Eid (date declared by government)', type: 'optional', bsDate: null, adDate: null, public: false },
  { id: 44, title: 'Siruwa Pawani Parwa (selected districts)', type: 'regional', bsDate: null, adDate: null, public: false },
  { id: 45, title: 'Prophet Muhammad Birth Anniversary', type: 'optional', bsDate: null, adDate: null, public: false },
  { id: 46, title: 'Guru Nanak Jayanti', type: 'optional', bsDate: null, adDate: null, public: false }
];

export const radioStations = [
  { id: 1, name: 'Radio Kantipur', city: 'Kathmandu', logoUrl: 'https://dummyimage.com/96x96/0f766e/ffffff&text=RK', streamUrl: 'https://stream.zeno.fm/radio-kantipur' },
  { id: 2, name: 'Hits FM', city: 'Lalitpur', logoUrl: 'https://dummyimage.com/96x96/dc2626/ffffff&text=Hits', streamUrl: 'https://stream.zeno.fm/hits-fm' },
  { id: 3, name: 'Ujyaalo 90 Network', city: 'Kathmandu', logoUrl: 'https://dummyimage.com/96x96/2563eb/ffffff&text=U90', streamUrl: 'https://stream.zeno.fm/ujyaalo' }
];

export const news = [
  { id: 1, category: 'politics', title: 'Parliament session focuses on budget priorities', summary: 'Leaders discussed fiscal priorities and service delivery reforms.', content: 'The federal parliament today held intensive discussions on the upcoming fiscal year\'s budget. Majority of the leaders emphasized on the need for infrastructure development and social welfare programs.', source: 'DailyNepal Desk', url: 'https://example.com/politics-1' },
  { id: 2, category: 'sports', title: 'Nepal announces squad for upcoming cricket series', summary: 'Selectors balanced young pace options with senior batting depth.', content: 'The Cricket Association of Nepal (CAN) has officially announced the squad for the upcoming bilateral series. The team features a mix of experienced campaigners and promising young talents who performed well in recent domestic matches.', source: 'DailyNepal Desk', url: 'https://example.com/sports-1' },
  { id: 3, category: 'business', title: 'Tourism businesses report stronger spring bookings', summary: 'Hotels and trekking operators expect continued growth.', content: 'Tourism entrepreneurs in Pokhara and Kathmandu are optimistic about the spring season as booking numbers have surpassed last year\'s figures. Improvements in international flight connectivity have contributed to this growth.', source: 'DailyNepal Desk', url: 'https://example.com/business-1' },
  { id: 4, category: 'entertainment', title: 'New Nepali film opens nationwide this week', summary: 'The release arrives with strong music and social media buzz.', content: 'Directed by a renowned filmmaker, the new social drama is set to release in over 100 theaters across Nepal. The movie has already created significant buzz on social media platforms through its catchy soundtrack.', source: 'DailyNepal Desk', url: 'https://example.com/entertainment-1' },
  { id: 5, category: 'technology', title: 'Startups expand digital payment tools outside valley', summary: 'Local merchants are adopting QR and wallet-based settlement.', content: 'Fintech startups are aggressively expanding their merchant networks to tier-2 and tier-3 cities. This move aims to bridge the digital divide and promote a cashless economy in rural parts of the country.', source: 'DailyNepal Desk', url: 'https://example.com/technology-1' }
];

export const blogPosts = [
  { id: 1, title: 'How to Read Nepali Panchang', slug: 'how-to-read-nepali-panchang', category: 'calendar', excerpt: 'A quick guide to tithi, nakshatra, yoga, and festivals.', content: '<p>Panchang combines lunar and solar calendar elements used for daily planning.</p>', metaTitle: 'How to Read Nepali Panchang', metaDescription: 'Understand Nepali panchang, tithi, nakshatra, and daily calendar data.' }
];

export const banners = [
  { id: 1, title: 'Nepali New Year', placement: 'home', imageUrl: 'https://dummyimage.com/1200x300/0f766e/ffffff&text=Nepali+Patro', linkUrl: '/', active: true },
  { id: 2, title: 'Daily Rashifal', placement: 'sidebar', imageUrl: 'https://dummyimage.com/600x300/dc2626/ffffff&text=Rashifal', linkUrl: '/rashifal', active: true },
  { id: 3, title: 'Live Radio', placement: 'mobile', imageUrl: 'https://dummyimage.com/600x240/2563eb/ffffff&text=Nepali+FM', linkUrl: '/radio', active: true }
];

export const rashifalEntries = signs.flatMap((sign, index) => ['daily', 'weekly', 'monthly'].map((period) => ({
  id: index * 3 + ['daily', 'weekly', 'monthly'].indexOf(period) + 1,
  sign,
  period,
  content: `${sign.toUpperCase()} ${period} rashifal: Focus on clear communication, practical decisions, and steady progress.`,
  luckyColor: ['red', 'green', 'blue', 'yellow'][index % 4],
  luckyNumber: (index + 3) % 9 + 1
})));
