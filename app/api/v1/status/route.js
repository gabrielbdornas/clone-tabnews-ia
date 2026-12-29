import database from "../../../../infra/database.js";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const resultado = await database.query(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections;
`);
  const { version, max_connections, opened_connections } = resultado.rows[0];

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: { version, max_connections, opened_connections },
    },
  });
}
