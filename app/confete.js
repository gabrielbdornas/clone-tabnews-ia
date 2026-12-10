"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  // As dimensões da janela só existem no navegador, após a montagem.
  useEffect(() => {
    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <ReactConfetti
      {...tamanho}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed" }}
    />
  );
}
