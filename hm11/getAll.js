const { createClient } = require('./db');

async function main() {
  const client = createClient();

  try {
    await client.connect();

    const result = await client.query('SELECT * FROM newsPosts ORDER BY id');

    console.log(result.rows);
  } catch (error) {
    console.error('Error fetching records:', error.message);
  } finally {
    await client.end();
  }
}

main();