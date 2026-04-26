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
      'DELETE FROM newsPosts WHERE id = $1 RETURNING id',
      [id],
    );

    console.log(result.rows[0] || null);
  } catch (error) {
    console.error('Error deleting record:', error.message);
  } finally {
    await client.end();
  }
}

main();