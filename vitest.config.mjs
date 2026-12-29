import { defineConfig } from "vitest/config";

// Credenciais do banco local, herdadas pelo servidor e pelos testes.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Espera o banco e sobe o servidor de produção antes dos testes; desliga o
    // servidor no fim.
    globalSetup: ["./tests/servidor.js"],
    // Os testes E2E compartilham o mesmo servidor e banco: um arquivo por vez,
    // para que um não interfira no outro (ex.: número de conexões abertas).
    fileParallelism: false,
    testTimeout: 15000,
    // Falha o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
