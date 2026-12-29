import { describe, expect, test, vi } from "vitest";

// Arquivo temporário: erros propositais para conferir se o CI os bloqueia.
describe("erros propositais", () => {
  test("tem uma variável não usada", () => {
    const naoUsada = 1;
    expect(true).toBe(true);
  });

  test("usa um mock", () => {
    const funcao = vi.fn(() => 42);
    expect(funcao()).toBe(42);
  });

  test("tem um expect que nunca é executado", () => {
    for (const item of []) {
      expect(item).toBe(1);
    }
  });
});
