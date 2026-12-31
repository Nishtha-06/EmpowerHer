CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS safety_emergency_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR(255) NOT NULL,
  name VARCHAR(120) NOT NULL,
  relationship VARCHAR(120) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  phone_label VARCHAR(80),
  source_contact_id VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT safety_emergency_contacts_phone_digits
    CHECK (phone ~ '^[+]?[0-9 ().-]{7,32}$')
);

CREATE INDEX IF NOT EXISTS safety_emergency_contacts_user_id_idx
  ON safety_emergency_contacts (user_id);
