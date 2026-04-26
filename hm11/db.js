
const { Client } = require('pg');

function createClient() {
  return new Client({
    host: 'localhost',
    port: 5432,
    user: process.env.PGUSER || process.env.USER,
    password: process.env.PGPASSWORD || '',
    database: process.env.PGDATABASE || 'news_service',
  });
}

module.exports = { createClient };