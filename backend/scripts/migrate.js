const fs = require('node:fs/promises');
const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const { Client } = require('pg');

async function migrate() {
  if (!process.env.DATABASE_URL) {
    throw new Error('Set DATABASE_URL in backend/.env before running migrations.');
  }

  const migrationsDirectory = path.resolve(
    __dirname,
    '../../database/migrations/safety',
  );
  const migrationFiles = (await fs.readdir(migrationsDirectory))
    .filter((file) => /^\d+_.*\.sql$/.test(file))
    .sort();

  if (migrationFiles.length === 0) {
    throw new Error(`No SQL migrations found in ${migrationsDirectory}.`);
  }

  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();

  try {
    for (const file of migrationFiles) {
      const migration = await fs.readFile(
        path.join(migrationsDirectory, file),
        'utf8',
      );
      await client.query(migration);
      console.log(`Applied ${file}`);
    }
  } finally {
    await client.end();
  }
}

migrate().catch((error) => {
  console.error('Database migration failed:', error.message);
  process.exitCode = 1;
});
