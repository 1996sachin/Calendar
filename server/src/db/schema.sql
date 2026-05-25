CREATE TABLE IF NOT EXISTS holidays (
  id SERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  holiday_type VARCHAR(40) NOT NULL,
  bs_date VARCHAR(12),
  ad_date DATE,
  description TEXT,
  is_public BOOLEAN DEFAULT false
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

CREATE TABLE IF NOT EXISTS cached_rates (
  key VARCHAR(60) PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);
