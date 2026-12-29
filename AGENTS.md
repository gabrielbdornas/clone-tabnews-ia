# AGENTS.md

Este arquivo dá contexto aos agentes de IA sobre este repositório.

## Visão geral

**clone-tabnews-ia**: um clone do [TabNews](https://www.tabnews.com.br) (o site de conteúdo e notícias de tecnologia da comunidade brasileira, projeto do curso.dev), construído com ajuda de IA.

## Stack

- **Next.js** com App Router (diretório `app/`)
- **React**
- JavaScript, sem TypeScript
- **Node.js 26**, fixado em `engines.node` no `package.json` (lido pelo CI) e no `.nvmrc` (lido pelo nvm: `nvm install`). Ao trocar de versão, altere os dois.

As versões exatas das dependências estão no `package.json`.

## Comandos

```bash
npm install     # instala as dependências
npm run dev     # servidor de desenvolvimento (next dev)
npm run build   # build de produção (next build)
npm run start   # sobe o build de produção (next start)
npm test        # sobe o banco, faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor

npm run services:up    # sobe o Postgres local no Docker (infra/compose.yaml)
npm run services:stop  # para o container, mantendo os dados
npm run services:down  # remove o container (os dados ficam no volume)

npm run lint          # verifica o código (ESLint)
npm run format        # formata os arquivos (Prettier)
npm run format:check  # só verifica a formatação, sem alterar nada
```

## Banco de dados local

- **PostgreSQL 19.0** (imagem `postgres:19.0-alpine`) rodando no Docker, definido em `infra/compose.yaml`.
- As credenciais de desenvolvimento ficam em `.env.development`, usado pelo container e carregado pelo Next.js no `npm run dev`.
- Os dados persistem no volume Docker `infra_postgres-data`.

```bash
docker exec -it postgres-dev psql -U local_user -d local_db   # abre o psql no banco local
```

## Testes

**Regra: toda rota precisa de um teste E2E.** O teste acessa o servidor e o banco de dados de verdade, sem mocks: faz requisições HTTP ao servidor de produção e, quando precisa conferir dados, consulta o Postgres local diretamente.

- Os testes ficam em `tests/integration/`, espelhando o caminho da rota. Ex.: `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.js`.
- `tests/servidor.js` (globalSetup do Vitest) espera o banco responder, sobe o `next start` na porta 3100 e o desliga no fim. Nos testes, a URL do servidor vem de `inject("urlBase")`.
- O `vitest.config.mjs` carrega o `.env.development`, então o servidor e os testes usam o mesmo banco local.
- Os arquivos de teste rodam um por vez (`fileParallelism: false`), porque compartilham o mesmo servidor e banco.
- O ESLint bloqueia mocks em `tests/` (`vi.mock`, `vi.fn`, `vi.spyOn` etc.), com a regra `vitest/no-restricted-vi-methods`.
- Todo teste precisa executar pelo menos um `expect`: com `expect.requireAssertions`, o Vitest falha o teste que termina sem nenhum.
- O CI roda `npm test` em todo pull request (`.github/workflows/tests.yaml`).

## Qualidade de código

- **ESLint** aponta problemas no código, com as regras recomendadas do JavaScript (`@eslint/js`) e as do Next.js (`eslint.config.mjs`). O `@eslint/js` deve ficar na mesma versão principal do `eslint`.
  Nos arquivos de teste (`tests/**/*.test.js`), também valem as regras recomendadas do Vitest (`@vitest/eslint-plugin`).
- **Prettier** cuida da formatação, com o estilo padrão (`.prettierrc`).

Ao terminar uma alteração, rode `npm run format` e `npm run lint` e corrija os erros apontados antes de fazer commit.

## Convenções

- Idioma do conteúdo e das mensagens de commit: **português (pt-BR)**.
- Branch principal: `main`.

## Fluxo de trabalho (GitHub Flow)

**Regra: toda alteração segue o GitHub Flow.** Nunca faça commit direto na `main`.

1. Parta sempre da `main` atualizada: `git switch main && git pull --ff-only`.
2. Crie uma branch com nome curto e descritivo: `git switch -c nome-da-branch`.
3. Faça os commits, envie a branch (`git push -u origin nome-da-branch`) e abra um pull request para a `main`.
4. Faça o merge só depois que o CI passar.
5. Depois do merge, apague a branch remota e a local:

```bash
git switch main && git pull --ff-only
git push origin --delete nome-da-branch   # se o GitHub ainda não a apagou no merge
git branch -d nome-da-branch
git fetch --prune                         # remove a referência à branch remota apagada
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
