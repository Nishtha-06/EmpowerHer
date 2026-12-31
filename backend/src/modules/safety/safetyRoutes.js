const express = require('express');
const { requireUserId } = require('./contactRoutes');

function positiveDuration(value) {
  return Number.isInteger(value) && value > 0 && value <= 1440;
}

function locationFields(body) {
  const latitude =
    body.latitude === undefined ? null : Number(body.latitude);
  const longitude =
    body.longitude === undefined ? null : Number(body.longitude);
  const accuracy =
    body.locationAccuracy === undefined ? null : Number(body.locationAccuracy);

  if (
    (latitude !== null && (!Number.isFinite(latitude) || latitude < -90 || latitude > 90)) ||
    (longitude !== null && (!Number.isFinite(longitude) || longitude < -180 || longitude > 180)) ||
    (accuracy !== null && (!Number.isFinite(accuracy) || accuracy < 0))
  ) {
    return null;
  }

  return { latitude, longitude, locationAccuracy: accuracy };
}

class InMemorySafetyRepository {
  constructor() {
    this.sos = new Map();
    this.locations = new Map();
    this.checkins = new Map();
  }

  async createSos(userId, input) {
    const id = String(this.sos.size + 1);
    const created = {
      id,
      userId,
      status: 'provider_not_configured',
      latitude: input.latitude,
      longitude: input.longitude,
      locationAccuracy: input.locationAccuracy,
      message: input.message || null,
      providerReference: null,
      failureReason: 'No emergency notification provider is configured.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.sos.set(id, created);
    return created;
  }

  async listSos(userId) {
    return [...this.sos.values()]
      .filter((item) => item.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async createLocationSession(userId, input) {
    const id = String(this.locations.size + 1);
    const now = new Date();
    const created = {
      id,
      userId,
      status: 'active',
      latitude: input.latitude,
      longitude: input.longitude,
      locationAccuracy: input.locationAccuracy,
      durationMinutes: input.durationMinutes,
      expiresAt: new Date(now.getTime() + input.durationMinutes * 60000).toISOString(),
      startedAt: now.toISOString(),
      stoppedAt: null,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };
    this.locations.set(id, created);
    return created;
  }

  async listLocationSessions(userId) {
    return [...this.locations.values()]
      .filter((item) => item.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async updateLocation(userId, id, input) {
    const session = this.locations.get(id);
    if (!session || session.userId !== userId) {
      return null;
    }
    if (session.status !== 'active' || new Date(session.expiresAt) <= new Date()) {
      if (session.status === 'active') {
        session.status = 'expired';
        session.updatedAt = new Date().toISOString();
      }
      return null;
    }
    Object.assign(session, input, { updatedAt: new Date().toISOString() });
    return session;
  }

  async stopLocationSession(userId, id) {
    const session = this.locations.get(id);
    if (!session || session.userId !== userId || session.status !== 'active') {
      return null;
    }
    session.status = 'cancelled';
    session.stoppedAt = new Date().toISOString();
    session.updatedAt = session.stoppedAt;
    return session;
  }

  async createCheckin(userId, input) {
    const id = String(this.checkins.size + 1);
    const now = new Date();
    const created = {
      id,
      userId,
      status: 'active',
      durationMinutes: input.durationMinutes,
      dueAt: new Date(now.getTime() + input.durationMinutes * 60000).toISOString(),
      completedAt: null,
      escalationRule: input.escalationRule || null,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };
    this.checkins.set(id, created);
    return created;
  }

  async listCheckins(userId) {
    const now = new Date();
    return [...this.checkins.values()]
      .filter((item) => item.userId === userId)
      .map((item) => {
        if (item.status === 'active' && new Date(item.dueAt) <= now) {
          item.status = 'missed';
          item.updatedAt = now.toISOString();
        }
        return item;
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async completeCheckin(userId, id) {
    const checkin = this.checkins.get(id);
    if (!checkin || checkin.userId !== userId || checkin.status !== 'active') {
      return null;
    }
    if (new Date(checkin.dueAt) <= new Date()) {
      checkin.status = 'missed';
      checkin.updatedAt = new Date().toISOString();
      return null;
    }
    checkin.status = 'safe';
    checkin.completedAt = new Date().toISOString();
    checkin.updatedAt = checkin.completedAt;
    return checkin;
  }

  async cancelCheckin(userId, id) {
    const checkin = this.checkins.get(id);
    if (!checkin || checkin.userId !== userId || checkin.status !== 'active') {
      return null;
    }
    checkin.status = 'cancelled';
    checkin.completedAt = new Date().toISOString();
    checkin.updatedAt = checkin.completedAt;
    return checkin;
  }
}

class PgSafetyRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async createSos(userId, input) {
    const result = await this.pool.query(
      `INSERT INTO safety_sos_alerts
       (user_id, status, latitude, longitude, location_accuracy, message, failure_reason)
       VALUES ($1, 'provider_not_configured', $2, $3, $4, $5,
               'No emergency notification provider is configured.')
       RETURNING id, user_id AS "userId", status, latitude, longitude,
                 location_accuracy AS "locationAccuracy", message,
                 provider_reference AS "providerReference",
                 failure_reason AS "failureReason", created_at AS "createdAt",
                 updated_at AS "updatedAt"`,
      [userId, input.latitude, input.longitude, input.locationAccuracy, input.message || null],
    );
    return result.rows[0];
  }

  async listSos(userId) {
    const result = await this.pool.query(
      `SELECT id, user_id AS "userId", status, latitude, longitude,
              location_accuracy AS "locationAccuracy", message,
              provider_reference AS "providerReference",
              failure_reason AS "failureReason", created_at AS "createdAt",
              updated_at AS "updatedAt"
       FROM safety_sos_alerts WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows;
  }

  async createLocationSession(userId, input) {
    const result = await this.pool.query(
      `INSERT INTO safety_location_sessions
       (user_id, latitude, longitude, location_accuracy, duration_minutes, expires_at)
       VALUES ($1, $2, $3, $4, $5, NOW() + ($5 * INTERVAL '1 minute'))
       RETURNING id, user_id AS "userId", status, latitude, longitude,
                 location_accuracy AS "locationAccuracy",
                 duration_minutes AS "durationMinutes", expires_at AS "expiresAt",
                 started_at AS "startedAt", stopped_at AS "stoppedAt",
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [userId, input.latitude, input.longitude, input.locationAccuracy, input.durationMinutes],
    );
    return result.rows[0];
  }

  async listLocationSessions(userId) {
    await this.pool.query(
      `UPDATE safety_location_sessions SET status = 'expired', updated_at = NOW()
       WHERE user_id = $1 AND status = 'active' AND expires_at <= NOW()`,
      [userId],
    );
    const result = await this.pool.query(
      `SELECT id, user_id AS "userId", status, latitude, longitude,
              location_accuracy AS "locationAccuracy",
              duration_minutes AS "durationMinutes", expires_at AS "expiresAt",
              started_at AS "startedAt", stopped_at AS "stoppedAt",
              created_at AS "createdAt", updated_at AS "updatedAt"
       FROM safety_location_sessions WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows;
  }

  async updateLocation(userId, id, input) {
    const result = await this.pool.query(
      `UPDATE safety_location_sessions
       SET latitude = $3, longitude = $4, location_accuracy = $5, updated_at = NOW(),
           status = CASE WHEN expires_at <= NOW() THEN 'expired' ELSE status END
       WHERE id = $1 AND user_id = $2 AND status = 'active'
       RETURNING id, user_id AS "userId", status, latitude, longitude,
                 location_accuracy AS "locationAccuracy",
                 duration_minutes AS "durationMinutes", expires_at AS "expiresAt",
                 started_at AS "startedAt", stopped_at AS "stoppedAt",
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [id, userId, input.latitude, input.longitude, input.locationAccuracy],
    );
    return result.rows[0] && result.rows[0].status === 'active'
      ? result.rows[0]
      : null;
  }

  async stopLocationSession(userId, id) {
    const result = await this.pool.query(
      `UPDATE safety_location_sessions
       SET status = 'cancelled', stopped_at = NOW(), updated_at = NOW()
       WHERE id = $1 AND user_id = $2 AND status = 'active'
       RETURNING id, user_id AS "userId", status, latitude, longitude,
                 location_accuracy AS "locationAccuracy",
                 duration_minutes AS "durationMinutes", expires_at AS "expiresAt",
                 started_at AS "startedAt", stopped_at AS "stoppedAt",
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [id, userId],
    );
    return result.rows[0] || null;
  }

  async createCheckin(userId, input) {
    const result = await this.pool.query(
      `INSERT INTO safety_checkins
       (user_id, duration_minutes, due_at, escalation_rule)
       VALUES ($1, $2, NOW() + ($2 * INTERVAL '1 minute'), $3)
       RETURNING id, user_id AS "userId", status,
                 duration_minutes AS "durationMinutes", due_at AS "dueAt",
                 completed_at AS "completedAt",
                 escalation_rule AS "escalationRule",
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [userId, input.durationMinutes, input.escalationRule || null],
    );
    return result.rows[0];
  }

  async listCheckins(userId) {
    await this.pool.query(
      `UPDATE safety_checkins SET status = 'missed', updated_at = NOW()
       WHERE user_id = $1 AND status = 'active' AND due_at <= NOW()`,
      [userId],
    );
    const result = await this.pool.query(
      `SELECT id, user_id AS "userId", status,
              duration_minutes AS "durationMinutes", due_at AS "dueAt",
              completed_at AS "completedAt",
              escalation_rule AS "escalationRule",
              created_at AS "createdAt", updated_at AS "updatedAt"
       FROM safety_checkins WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows;
  }

  async completeCheckin(userId, id) {
    const result = await this.pool.query(
      `UPDATE safety_checkins
       SET status = 'safe', completed_at = NOW(), updated_at = NOW()
       WHERE id = $1 AND user_id = $2 AND status = 'active' AND due_at > NOW()
       RETURNING id, user_id AS "userId", status,
                 duration_minutes AS "durationMinutes", due_at AS "dueAt",
                 completed_at AS "completedAt",
                 escalation_rule AS "escalationRule",
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [id, userId],
    );
    if (!result.rows[0]) {
      await this.pool.query(
        `UPDATE safety_checkins SET status = 'missed', updated_at = NOW()
         WHERE id = $1 AND user_id = $2 AND status = 'active' AND due_at <= NOW()`,
        [id, userId],
      );
    }
    return result.rows[0] || null;
  }

  async cancelCheckin(userId, id) {
    const result = await this.pool.query(
      `UPDATE safety_checkins
       SET status = 'cancelled', completed_at = NOW(), updated_at = NOW()
       WHERE id = $1 AND user_id = $2 AND status = 'active'
       RETURNING id, user_id AS "userId", status,
                 duration_minutes AS "durationMinutes", due_at AS "dueAt",
                 completed_at AS "completedAt",
                 escalation_rule AS "escalationRule",
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [id, userId],
    );
    return result.rows[0] || null;
  }
}

function createSafetyRouter(repository) {
  const router = express.Router();
  router.use(requireUserId);

  router.post('/sos', async (req, res, next) => {
    try {
      const location = locationFields(req.body || {});
      if (!location) {
        return res.status(400).json({ error: 'Invalid location coordinates.' });
      }
      const result = await repository.createSos(req.userId, {
        ...location,
        message: typeof req.body.message === 'string' ? req.body.message.trim() : null,
      });
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  });
  router.get('/sos', async (req, res, next) => {
    try {
      res.json(await repository.listSos(req.userId));
    } catch (error) {
      next(error);
    }
  });

  router.post('/location-sessions', async (req, res, next) => {
    try {
      const location = locationFields(req.body || {});
      if (!location || !positiveDuration(req.body.durationMinutes)) {
        return res.status(400).json({
          error: 'durationMinutes must be an integer between 1 and 1440.',
          fields: { durationMinutes: 'Invalid duration.' },
        });
      }
      const result = await repository.createLocationSession(req.userId, {
        ...location,
        durationMinutes: req.body.durationMinutes,
      });
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  });
  router.get('/location-sessions', async (req, res, next) => {
    try {
      res.json(await repository.listLocationSessions(req.userId));
    } catch (error) {
      next(error);
    }
  });
  router.put('/location-sessions/:id/location', async (req, res, next) => {
    try {
      const location = locationFields(req.body || {});
      if (!location) {
        return res.status(400).json({ error: 'Invalid location coordinates.' });
      }
      const result = await repository.updateLocation(req.userId, req.params.id, location);
      if (!result) {
        return res.status(404).json({ error: 'Active location session not found.' });
      }
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
  router.post('/location-sessions/:id/stop', async (req, res, next) => {
    try {
      const result = await repository.stopLocationSession(req.userId, req.params.id);
      if (!result) {
        return res.status(404).json({ error: 'Active location session not found.' });
      }
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  router.post('/checkins', async (req, res, next) => {
    try {
      if (!positiveDuration(req.body?.durationMinutes)) {
        return res.status(400).json({
          error: 'durationMinutes must be an integer between 1 and 1440.',
          fields: { durationMinutes: 'Invalid duration.' },
        });
      }
      const result = await repository.createCheckin(req.userId, {
        durationMinutes: req.body.durationMinutes,
        escalationRule:
          typeof req.body.escalationRule === 'string'
            ? req.body.escalationRule.trim() || null
            : null,
      });
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  });
  router.get('/checkins', async (req, res, next) => {
    try {
      res.json(await repository.listCheckins(req.userId));
    } catch (error) {
      next(error);
    }
  });
  router.post('/checkins/:id/complete', async (req, res, next) => {
    try {
      const result = await repository.completeCheckin(req.userId, req.params.id);
      if (!result) {
        return res.status(409).json({ error: 'Check-in is not active or has expired.' });
      }
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
  router.post('/checkins/:id/cancel', async (req, res, next) => {
    try {
      const result = await repository.cancelCheckin(req.userId, req.params.id);
      if (!result) {
        return res.status(404).json({ error: 'Active check-in not found.' });
      }
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  return router;
}

module.exports = {
  InMemorySafetyRepository,
  PgSafetyRepository,
  createSafetyRouter,
};
