CREATE TABLE IF NOT EXISTS safety_sos_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR(255) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'provider_not_configured'
    CHECK (status IN ('provider_not_configured', 'pending', 'confirmed', 'failed', 'cancelled')),
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  location_accuracy DOUBLE PRECISION,
  message TEXT,
  provider_reference VARCHAR(255),
  failure_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS safety_sos_alerts_user_created_idx
  ON safety_sos_alerts (user_id, created_at DESC);
