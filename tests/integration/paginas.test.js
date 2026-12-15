import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra que o site está em construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);

    const html = await resposta.text();
    // Confere o título visível, e não só o <title> da aba.
    expect(html).toMatch(/<h1[^>]*>Em construção<\/h1>/i);
  });
});

describe("GET de um endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
