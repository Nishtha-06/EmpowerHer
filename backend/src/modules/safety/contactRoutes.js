const express = require('express');
const { validateContact } = require('./contactValidation');

function requireUserId(req, res, next) {
  const userId = req.header('x-user-id');
  if (!userId || !userId.trim()) {
    return res.status(401).json({ error: 'A user identity is required.' });
  }
  req.userId = userId.trim();
  next();
}

function createContactRouter(repository) {
  const router = express.Router();
  router.use(requireUserId);

  router.get('/contacts', async (req, res, next) => {
    try {
      res.json(await repository.list(req.userId));
    } catch (error) {
      next(error);
    }
  });

  router.post('/contacts', async (req, res, next) => {
    try {
      const { errors, value } = validateContact(req.body);
      if (Object.keys(errors).length > 0) {
        return res.status(400).json({ error: 'Invalid contact.', fields: errors });
      }

      const created = await repository.create(req.userId, value);
      res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  });

  router.put('/contacts/:id', async (req, res, next) => {
    try {
      const existing = await repository.findById(req.userId, req.params.id);
      if (!existing) {
        return res.status(404).json({ error: 'Contact not found.' });
      }

      const { errors, value } = validateContact(req.body);
      if (Object.keys(errors).length > 0) {
        return res.status(400).json({ error: 'Invalid contact.', fields: errors });
      }

      const updated = await repository.update(req.userId, req.params.id, value);
      res.json(updated);
    } catch (error) {
      next(error);
    }
  });

  router.delete('/contacts/:id', async (req, res, next) => {
    try {
      const removed = await repository.remove(req.userId, req.params.id);
      if (!removed) {
        return res.status(404).json({ error: 'Contact not found.' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  return router;
}

module.exports = { createContactRouter, requireUserId };
