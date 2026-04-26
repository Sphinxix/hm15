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

  const fields = [];
  const values = [];
  let index = 1;

  if (args.title !== undefined) {
    fields.push(`title = $${index}`);
    values.push(args.title);
    index += 1;
  }

  if (args.text !== undefined) {
    fields.push(`text = $${index}`);
    values.push(args.text);
    index += 1;
  }

  if (fields.length === 0) {
    console.error('Please provide at least one field to update: --title or --text');
    process.exit(1);
  }

  values.push(id);

  try {
    await client.connect();

    const result = await client.query(
      `
      UPDATE newsPosts
      SET ${fields.join(', ')}
      WHERE id = $${index}
      RETURNING *
      `,
      values,
    );

    console.log(result.rows[0] || null);
  } catch (error) {
    console.error('Error updating record:', error.message);
  } finally {
    await client.end();
  }
}

main();