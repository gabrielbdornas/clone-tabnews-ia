import { Suspense } from "react";
import { connection } from "next/server";
import Confete from "./confete";

const URL_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1";

async function buscarTotal() {
  try {
    const resposta = await fetch(URL_CONTEUDOS, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!resposta.ok) return null;

    // A API informa o total de conteúdos no cabeçalho de paginação.
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isInteger(total) && total > 0 ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  // Garante a leitura a cada acesso, e não durante o build.
  await connection();
  const total = await buscarTotal();

  if (total === null) {
    return <>Não foi possível carregar o total de conteúdos agora.</>;
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos públicos no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Em construção</h1   >
      <p>
        Estamos neste exato momento reconstruindo o tabnews, um lugar na
        internet para quem trabalha com Tecnologia e precisa consumir conteúdo
        com valor concreto.
      </p>
      <p>
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br">Visitar o TabNews oficial</a>
      <a href="/">Voltar ao início</a>
    </main>
  );
}
