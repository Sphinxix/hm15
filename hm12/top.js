const { createClient } = require('./db');
const { parseArgs } = require('./utils/args');

async function main() {
  const client = createClient();
  const args = parseArgs(process.argv);

  const top = Number(args.top ?? 5);

  if (!Number.isInteger(top) || top < 1) {
    console.error('Usage: node top.js --top=5');
    process.exit(1);
  }

  try {
    await client.connect();

    const result = await client.query(
      `
      SELECT category, SUM(views) AS total_views
      FROM videos
      GROUP BY category
      ORDER BY total_views DESC
      LIMIT $1
      `,
      [top],
    );

    result.rows.forEach((row, index) => {
      console.log(`${index + 1}. ${row.category} - ${row.total_views}`);
    });
  } catch (error) {
    console.error('Error getting top categories:', error.message);
  } finally {
    await client.end();
  }
}

main();