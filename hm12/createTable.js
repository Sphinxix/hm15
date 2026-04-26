const { createClient } = require('./db');

async function main() {
  const client = createClient();

  try {
    await client.connect();

    await client.query(`
      CREATE TABLE IF NOT EXISTS videos (
        id SERIAL PRIMARY KEY,
        title TEXT,
        views REAL,
        category TEXT
      )
    `);

    console.log('Table videos created successfully');
  } catch (error) {
    console.error('Error creating table:', error.message);
  } finally {
    await client.end();
  }
}

main();