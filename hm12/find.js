const { createClient } = require('./db');
const { parseArgs } = require('./utils/args');

async function main() {
  const client = createClient();
  const args = parseArgs(process.argv);

  const search = args.search;

  if (!search) {
    console.error('Usage: node find.js --search=funny');
    process.exit(1);
  }

  try {
    await client.connect();

    const result = await client.query(
      `
      SELECT * FROM videos
      WHERE title ILIKE $1
      ORDER BY id
      `,
      [`%${search}%`],
    );

    console.log(result.rows);
  } catch (error) {
    console.error('Error finding records:', error.message);
  } finally {
    await client.end();
  }
}

main();