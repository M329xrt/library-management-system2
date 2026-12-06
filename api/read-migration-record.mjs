import { Client } from "pg";

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

try {
  await client.connect();

  const result = await client.query(
    'SELECT migration_name, checksum, logs FROM "_prisma_migrations" WHERE migration_name = $1',
    ["20261114203603_add_user_password_hash"]
  );

  console.log(result.rows);
} catch (error) {
  console.error(error.message);
} finally {
  await client.end();
}
