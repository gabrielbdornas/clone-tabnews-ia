"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  // As dimensões da janela só existem no navegador, após a montagem.
  useEffect(() => {
    if (terminou) return;

    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <ReactConfetti
      {...tamanho}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed" }}
    />
  );
}
