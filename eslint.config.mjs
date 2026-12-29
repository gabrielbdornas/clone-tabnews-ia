import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

// Os testes são E2E, sem mocks (veja a seção "Testes" do AGENTS.md).
const semMocks = "Não use mocks: o teste deve acessar o servidor e o banco.";

const eslintConfig = defineConfig([
  // Regras recomendadas do JavaScript. Vêm antes das do Next.js, que podem
  // sobrescrevê-las.
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  // Regras recomendadas do Vitest, só nos arquivos de teste.
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  // Bloqueia mocks nos testes e nos arquivos de apoio de tests/.
  {
    files: ["tests/**/*.{js,jsx,mjs,cjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          // Módulos e objetos
          mock: semMocks,
          doMock: semMocks,
          importMock: semMocks,
          mockObject: semMocks,
          // Funções
          fn: semMocks,
          spyOn: semMocks,
          // Variáveis globais e de ambiente
          stubGlobal: semMocks,
          stubEnv: semMocks,
          // Relógio
          useFakeTimers: semMocks,
          setSystemTime: semMocks,
        },
      ],
    },
  },
  // Desativa as regras do ESLint que conflitam com o Prettier.
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
