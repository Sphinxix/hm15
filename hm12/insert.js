const { createClient } = require('./db');
const { parseArgs } = require('./utils/args');

async function main() {
  const client = createClient();
  const args = parseArgs(process.argv);

  const { title, views, category } = args;
  const parsedViews = Number(views);

  if (!title || !category || Number.isNaN(parsedViews)) {
    console.error('Usage: node insert.js --title="Video" --views=123.5 --category="fun"');
    process.exit(1);
  }

  try {
    await client.connect();

    const result = await client.query(
      `
      INSERT INTO videos (title, views, category)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [title, parsedViews, category],
    );

    console.log(result.rows[0]);
  } catch (error) {
    console.error('Error inserting record:', error.message);
  } finally {
    await client.end();
  }
}

main();