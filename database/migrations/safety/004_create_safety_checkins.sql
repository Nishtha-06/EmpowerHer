CREATE TABLE IF NOT EXISTS safety_checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR(255) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'safe', 'cancelled', 'missed', 'escalated')),
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  due_at TIMESTAMPTZ NOT NULL,
  completed_at TIMESTAMPTZ,
  escalation_rule TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS safety_checkins_user_status_idx
  ON safety_checkins (user_id, status, due_at);
