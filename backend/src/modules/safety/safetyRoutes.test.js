const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const request = require('supertest');
const {
  InMemorySafetyRepository,
  createSafetyRouter,
} = require('./safetyRoutes');

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use('/api/safety', createSafetyRouter(new InMemorySafetyRepository()));
  return app;
}

test('creates a provider-safe SOS record and keeps it in user history', async () => {
  const app = createTestApp();
  const headers = { 'x-user-id': 'user-a' };
  const created = await request(app)
    .post('/api/safety/sos')
    .set(headers)
    .send({ latitude: 23.0225, longitude: 72.5714, message: 'Need help' });

  assert.equal(created.status, 201);
  assert.equal(created.body.status, 'provider_not_configured');
  assert.equal(created.body.failureReason, 'No emergency notification provider is configured.');

  const history = await request(app).get('/api/safety/sos').set(headers);
  assert.equal(history.status, 200);
  assert.equal(history.body.length, 1);

  const otherUser = await request(app)
    .get('/api/safety/sos')
    .set('x-user-id', 'user-b');
  assert.equal(otherUser.body.length, 0);
});

test('rejects invalid location values', async () => {
  const response = await request(createTestApp())
    .post('/api/safety/location-sessions')
    .set('x-user-id', 'user-a')
    .send({ durationMinutes: 30, latitude: 91, longitude: 72 });

  assert.equal(response.status, 400);
});

test('starts, updates, and stops a location session', async () => {
  const app = createTestApp();
  const headers = { 'x-user-id': 'user-a' };
  const started = await request(app)
    .post('/api/safety/location-sessions')
    .set(headers)
    .send({ durationMinutes: 30, latitude: 23.0225, longitude: 72.5714 });

  assert.equal(started.status, 201);
  assert.equal(started.body.status, 'active');

  const updated = await request(app)
    .put(`/api/safety/location-sessions/${started.body.id}/location`)
    .set(headers)
    .send({ latitude: 23.03, longitude: 72.58, locationAccuracy: 12 });

  assert.equal(updated.status, 200);
  assert.equal(updated.body.latitude, 23.03);

  const stopped = await request(app)
    .post(`/api/safety/location-sessions/${started.body.id}/stop`)
    .set(headers)
    .send();
  assert.equal(stopped.status, 200);
  assert.equal(stopped.body.status, 'cancelled');
});

test('starts, completes, and cancels check-ins', async () => {
  const app = createTestApp();
  const headers = { 'x-user-id': 'user-a' };
  const started = await request(app)
    .post('/api/safety/checkins')
    .set(headers)
    .send({ durationMinutes: 60, escalationRule: 'Notify trusted contacts' });

  assert.equal(started.status, 201);
  assert.equal(started.body.status, 'active');

  const completed = await request(app)
    .post(`/api/safety/checkins/${started.body.id}/complete`)
    .set(headers)
    .send();
  assert.equal(completed.status, 200);
  assert.equal(completed.body.status, 'safe');

  const second = await request(app)
    .post('/api/safety/checkins')
    .set(headers)
    .send({ durationMinutes: 30 });
  assert.equal(second.status, 201);

  const cancelled = await request(app)
    .post(`/api/safety/checkins/${second.body.id}/cancel`)
    .set(headers)
    .send();
  assert.equal(cancelled.status, 200);
  assert.equal(cancelled.body.status, 'cancelled');
});
