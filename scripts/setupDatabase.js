const { query } = require('../src/services/db');

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS flagged_content (
    id SERIAL PRIMARY KEY,
    platform VARCHAR(50) NOT NULL,
    author VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    risk_category VARCHAR(50) NOT NULL,
    ai_confidence REAL NOT NULL,
    reason TEXT,
    military_context TEXT,
    timestamp TIMESTAMPTZ DEFAULT NOW()
  );
`;

const setupDatabase = async () => {
  try {
    console.log('Setting up the database...');
    await query(createTableQuery);
    console.log('Database table "flagged_content" is ready.');
    process.exit(0);
  } catch (err) {
    console.error('Error setting up the database:', err);
    process.exit(1);
  }
};

setupDatabase();
