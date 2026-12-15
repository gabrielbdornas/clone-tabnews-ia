# AGENTS.md

Este arquivo dá contexto aos agentes de IA sobre este repositório.

## Visão geral

**clone-tabnews-ia**: um clone do [TabNews](https://www.tabnews.com.br) (o site de conteúdo e notícias de tecnologia da comunidade brasileira, projeto do curso.dev), construído com ajuda de IA.

## Stack

- **Next.js** com App Router (diretório `app/`)
- **React**
- JavaScript, sem TypeScript

As versões exatas das dependências estão no `package.json`.

## Comandos

```bash
npm install     # instala as dependências
npm run dev     # servidor de desenvolvimento (next dev)
npm run build   # build de produção (next build)
npm run start   # sobe o build de produção (next start)
npm test        # faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor

npm run lint          # verifica o código (ESLint)
npm run format        # formata os arquivos (Prettier)
npm run format:check  # só verifica a formatação, sem alterar nada
```

## Qualidade de código

- **ESLint** aponta problemas no código, com as regras do Next.js (`eslint.config.mjs`).
- **Prettier** cuida da formatação, com o estilo padrão (`.prettierrc`).

Ao terminar uma alteração, rode `npm run format` e `npm run lint` e corrija os erros apontados antes de fazer commit.

## Convenções

- Idioma do conteúdo e das mensagens de commit: **português (pt-BR)**.
- Branch principal: `main`.
