import { Client } from "pg";

// Quando existir DATABASE_URL (ex.: banco do Neon nos deploys da Vercel),
// ela tem preferência sobre as credenciais separadas e a conexão usa SSL.
function obterConfiguracao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: true },
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

function criarCliente() {
  return new Client(obterConfiguracao());
}

// Abre uma conexão, executa a consulta e fecha a conexão, mesmo se der erro.
async function query(consulta) {
  const cliente = criarCliente();

  try {
    await cliente.connect();
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

const database = { query };

export default database;
