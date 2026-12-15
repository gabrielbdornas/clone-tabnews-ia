import { describe, expect, inject, test } from "vitest";
import database from "../../../../../infra/database.js";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna a data atual e as informações do banco de dados", async () => {
    // Valores lidos direto do banco, para comparar com a resposta da API.
    const { rows } = await database.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS max_connections;
    `);
    const esperado = rows[0];

    const antes = Date.now();
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const depois = Date.now();

    expect(resposta.status).toBe(200);
    expect(resposta.headers.get("content-type")).toMatch(/application\/json/);

    const corpo = await resposta.json();

    const updatedAt = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(updatedAt.toISOString());
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(depois + 1000);

    expect(corpo.dependencies.database).toEqual({
      version: esperado.version,
      max_connections: esperado.max_connections,
      // Só a conexão da própria rota fica aberta durante a consulta.
      opened_connections: 1,
    });
    expect(corpo.dependencies.database.version).toMatch(/^19\.0/);
  });
});

describe("GET /api/v1/status (erro proposital)", () => {
  test("acessa a rota sem verificar nada", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
