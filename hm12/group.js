const { createClient } = require('./db');

async function main() {
  const client = createClient();

  try {
    await client.connect();

    const result = await client.query(`
      SELECT category, SUM(views) AS total_views
      FROM videos
      GROUP BY category
      ORDER BY category
    `);

    result.rows.forEach((row) => {
      console.log(`${row.category} - ${row.total_views}`);
    });
  } catch (error) {
    console.error('Error grouping records:', error.message);
  } finally {
    await client.end();
  }
}

main();