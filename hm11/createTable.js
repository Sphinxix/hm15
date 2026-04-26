const { createClient } = require('./db');

async function main() {
  const client = createClient();

  try {
    await client.connect();

    await client.query(`
      CREATE TABLE IF NOT EXISTS newsPosts (
        id SERIAL PRIMARY KEY,
        title TEXT,
        text TEXT,
        created_date TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log('Table newsPosts created successfully');
  } catch (error) {
    console.error('Error creating table:', error.message);
  } finally {
    await client.end();
  }
}

main();