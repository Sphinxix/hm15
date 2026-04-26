const { createClient } = require('./db');
const { parseArgs } = require('./utils/args');

async function main() {
  const client = createClient();
  const args = parseArgs(process.argv);

  const { title, text } = args;

  if (!title || !text) {
    console.error('Please provide --title and --text');
    process.exit(1);
  }

  try {
    await client.connect();

    const result = await client.query(
      `
      INSERT INTO newsPosts (title, text)
      VALUES ($1, $2)
      RETURNING *
      `,
      [title, text],
    );

    console.log(result.rows[0]);
  } catch (error) {
    console.error('Error inserting record:', error.message);
  } finally {
    await client.end();
  }
}

main();