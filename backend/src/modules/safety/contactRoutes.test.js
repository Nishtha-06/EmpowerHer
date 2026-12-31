const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const request = require('supertest');
const { createContactRouter } = require('./contactRoutes');
const { InMemoryContactRepository } = require('./contactRepository');

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use('/api/safety', createContactRouter(new InMemoryContactRepository()));
  return app;
}

test('requires a user identity', async () => {
  const response = await request(createTestApp()).get('/api/safety/contacts');
  assert.equal(response.status, 401);
});

test('creates, lists, updates, and deletes only the same user contacts', async () => {
  const app = createTestApp();

  const created = await request(app)
    .post('/api/safety/contacts')
    .set('x-user-id', 'user-a')
    .send({
      name: 'Asha',
      relationship: 'Sister',
      phone: '+91 98765 43210',
      phoneLabel: 'Mobile',
      sourceContactId: 'phone-1',
    });

  assert.equal(created.status, 201);
  assert.equal(created.body.name, 'Asha');

  const userAList = await request(app)
    .get('/api/safety/contacts')
    .set('x-user-id', 'user-a');
  assert.equal(userAList.status, 200);
  assert.equal(userAList.body.length, 1);

  const userBList = await request(app)
    .get('/api/safety/contacts')
    .set('x-user-id', 'user-b');
  assert.equal(userBList.body.length, 0);

  const updated = await request(app)
    .put(`/api/safety/contacts/${created.body.id}`)
    .set('x-user-id', 'user-a')
    .send({
      name: 'Asha Patel',
      relationship: 'Sister',
      phone: '9876543210',
      phoneLabel: 'Mobile',
      sourceContactId: 'phone-1',
    });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.name, 'Asha Patel');

  const wrongUserUpdate = await request(app)
    .put(`/api/safety/contacts/${created.body.id}`)
    .set('x-user-id', 'user-b')
    .send({
      name: 'Unauthorized',
      relationship: 'Other',
      phone: '9876543210',
    });
  assert.equal(wrongUserUpdate.status, 404);

  const deleted = await request(app)
    .delete(`/api/safety/contacts/${created.body.id}`)
    .set('x-user-id', 'user-a');
  assert.equal(deleted.status, 204);
});

test('rejects invalid contact fields', async () => {
  const response = await request(createTestApp())
    .post('/api/safety/contacts')
    .set('x-user-id', 'user-a')
    .send({ name: '', relationship: '', phone: '12' });

  assert.equal(response.status, 400);
  assert.deepEqual(response.body.fields, {
    name: 'Name is required.',
    relationship: 'Relationship is required.',
    phone: 'Phone number must contain 7 to 15 digits.',
  });
});
