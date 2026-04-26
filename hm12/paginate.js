const { createClient } = require('./db');
const { parseArgs } = require('./utils/args');

async function main() {
  const client = createClient();
  const args = parseArgs(process.argv);

  const page = Number(args.page ?? 1);
  const size = Number(args.size ?? 10);

  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(size) || size < 1) {
    console.error('Usage: node paginate.js --page=1 --size=10');
    process.exit(1);
  }

  const offset = (page - 1) * size;

  try {
    await client.connect();

    const result = await client.query(
      `
      SELECT * FROM videos
      ORDER BY id
      LIMIT $1 OFFSET $2
      `,
      [size, offset],
    );

    console.log(result.rows);
  } catch (error) {
    console.error('Error fetching paginated records:', error.message);
  } finally {
    await client.end();
  }
}

main();