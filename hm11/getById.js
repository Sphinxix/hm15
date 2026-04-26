const { createClient } = require('./db');
const { parseArgs } = require('./utils/args');

async function main() {
  const client = createClient();
  const args = parseArgs(process.argv);
  const id = Number(args.id);

  if (!Number.isInteger(id)) {
    console.error('Please provide valid --id');
    process.exit(1);
  }

  try {
    await client.connect();

    const result = await client.query(
      'SELECT * FROM newsPosts WHERE id = $1',
      [id],
    );

    console.log(result.rows[0] || null);
  } catch (error) {
    console.error('Error fetching record:', error.message);
  } finally {
    await client.end();
  }
}

main();