"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

// Botao que copia um texto para a area de transferencia e confirma com texto visivel e aviso para leitor de tela.
export default function CopyButton({
  texto,
  rotulo,
  rotuloCopiado,
  className = "copy-btn",
}: {
  texto: string;
  rotulo: string;
  rotuloCopiado: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    window.setTimeout(() => setStatus("idle"), 2400);
  }

  return (
    <>
      <button type="button" className={className} data-copied={status === "copied"} onClick={copiar}>
        {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {status === "copied" ? rotuloCopiado : status === "error" ? "Não foi possível copiar" : rotulo}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied" ? rotuloCopiado : status === "error" ? "Não foi possível copiar. Selecione o texto e copie manualmente." : ""}
      </span>
    </>
  );
}
