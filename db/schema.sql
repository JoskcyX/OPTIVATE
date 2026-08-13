CREATE TABLE IF NOT EXISTS opportunities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  type TEXT NOT NULL, -- scholarship | internship | fellowship | conference | seminar | webinar
  description TEXT,
  provider_name TEXT,
  country_scope TEXT, -- 'Nigeria' or 'International'
  field_of_study TEXT, -- comma-separated, e.g. "Engineering,Any"
  education_level TEXT, -- comma-separated
  funding_amount TEXT,
  is_fully_funded INTEGER DEFAULT 0,
  application_deadline TEXT, -- ISO date string
  application_url TEXT,
  source_type TEXT, -- institution_submitted | partner_feed | ai_discovered | user_submitted
  verification_status TEXT DEFAULT 'unverified',
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT,
  whatsapp_number TEXT,
  education_level TEXT,
  field_of_study TEXT,
  state TEXT,
  interested_types TEXT, -- comma-separated
  wants_international INTEGER DEFAULT 0,
  wants_local INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS provider_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  org_name TEXT,
  org_type TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  wants_to_list TEXT,
  message TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS saved_opportunities (
  student_id INTEGER,
  opportunity_id INTEGER,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, opportunity_id)
);

CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT,
  whatsapp_number TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
