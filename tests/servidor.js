import { spawn } from "node:child_process";
import database from "../infra/database.js";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

async function esperarServidor(processo, limiteEmMs = 30000) {
  const inicio = Date.now();

  while (Date.now() - inicio < limiteEmMs) {
    if (processo.exitCode !== null) {
      throw new Error(`O servidor encerrou com o código ${processo.exitCode}.`);
    }

    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error("O servidor não respondeu a tempo.");
}

async function esperarBanco(limiteEmMs = 30000) {
  const inicio = Date.now();

  while (Date.now() - inicio < limiteEmMs) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error("O banco de dados não respondeu a tempo.");
}

export default async function iniciarServidor({ provide }) {
  // O container pode ter acabado de subir com `npm run services:up`.
  await esperarBanco();

  // Usa o build gerado pelo `next build` no script `npm test`.
  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "ignore",
    // Cria um grupo de processos para desligar o servidor e seus filhos juntos.
    detached: true,
  });

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    process.kill(-servidor.pid, "SIGTERM");
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return () => {
    if (servidor.exitCode === null) process.kill(-servidor.pid, "SIGTERM");
  };
}
