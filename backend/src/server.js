const express = require('express');
const { Pool } = require('pg');
const { createContactRouter } = require('./modules/safety/contactRoutes');
const {
  InMemoryContactRepository,
  PgContactRepository,
} = require('./modules/safety/contactRepository');
const {
  InMemorySafetyRepository,
  PgSafetyRepository,
  createSafetyRouter,
} = require('./modules/safety/safetyRoutes');

function createApp() {
  const app = express();
  app.use(express.json());

  let repository;
  let safetyRepository;
  if (process.env.SAFETY_STORAGE === 'memory') {
    repository = new InMemoryContactRepository();
    safetyRepository = new InMemorySafetyRepository();
  } else if (process.env.DATABASE_URL) {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    repository = new PgContactRepository(pool);
    safetyRepository = new PgSafetyRepository(pool);
  } else {
    throw new Error('Set DATABASE_URL or SAFETY_STORAGE=memory before starting the server.');
  }

  app.use('/api/safety', createContactRouter(repository));
  app.use('/api/safety', createSafetyRouter(safetyRepository));
  app.use((error, req, res, next) => {
    if (res.headersSent) {
      return next(error);
    }
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`EmpowerHer API listening on port ${port}`);
  });
}

module.exports = { createApp };