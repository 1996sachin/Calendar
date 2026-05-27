CREATE TABLE IF NOT EXISTS holidays (
  id SERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  holiday_type VARCHAR(40) NOT NULL,
  bs_date VARCHAR(12),
  ad_date DATE,
  description TEXT,
  is_public BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS calendar_days (
  id SERIAL PRIMARY KEY,
  bs_year INTEGER NOT NULL,
  bs_month INTEGER NOT NULL,
  bs_day INTEGER NOT NULL,
  ad_date DATE NOT NULL,
  weekday VARCHAR(40),
  tithi VARCHAR(80),
  festival VARCHAR(180),
  panchang JSONB DEFAULT '{}'::jsonb,
  is_public_holiday BOOLEAN DEFAULT false,
  UNIQUE(bs_year, bs_month, bs_day),
  UNIQUE(ad_date)
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  slug VARCHAR(260) UNIQUE NOT NULL,
  category VARCHAR(80) NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  meta_title VARCHAR(180),
  meta_description VARCHAR(240),
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS radio_stations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  logo_url TEXT,
  stream_url TEXT NOT NULL,
  city VARCHAR(120),
  active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS rashifal (
  id SERIAL PRIMARY KEY,
  sign VARCHAR(40) NOT NULL,
  period VARCHAR(20) NOT NULL,
  content TEXT NOT NULL,
  source_date DATE DEFAULT CURRENT_DATE,
  UNIQUE(sign, period, source_date)
);

CREATE TABLE IF NOT EXISTS forex_rates (
  id SERIAL PRIMARY KEY,
  source_date DATE NOT NULL,
  currency VARCHAR(3) NOT NULL,
  unit INTEGER DEFAULT 1,
  buying NUMERIC(12, 4) NOT NULL,
  selling NUMERIC(12, 4) NOT NULL,
  provider VARCHAR(120) DEFAULT 'Nepal Rastra Bank',
  UNIQUE(source_date, currency)
);

CREATE TABLE IF NOT EXISTS metal_rates (
  id SERIAL PRIMARY KEY,
  source_date DATE NOT NULL UNIQUE,
  hallmark_gold NUMERIC(12, 2) NOT NULL,
  tejabi_gold NUMERIC(12, 2) NOT NULL,
  silver NUMERIC(12, 2) NOT NULL,
  provider VARCHAR(120)
);

CREATE TABLE IF NOT EXISTS news_items (
  id SERIAL PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  category VARCHAR(80) NOT NULL,
  summary TEXT,
  source VARCHAR(140),
  url TEXT,
  published_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS banners (
  id SERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  placement VARCHAR(80) NOT NULL,
  image_url TEXT NOT NULL,
  link_url TEXT,
  active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS weather_cache (
  city VARCHAR(120) PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cached_rates (
  key VARCHAR(60) PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);
