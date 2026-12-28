"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Cover from "@/components/Cover";

// Midia principal do case. Video toca mudo e em loop; com movimento reduzido, fica pausado com controles.
// Quando toca sozinho, um botao permite pausar (WCAG 2.2.2: conteudo em movimento por mais de 5 segundos).
export default function CaseMedia({ nome, capa, video }: { nome: string; capa: string; video?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (!mq.matches) ref.current?.play().catch(() => {});
  }, []);

  if (!video) return <Cover src={capa} alt={`Telas do projeto ${nome}`} label={nome} />;

  const alternar = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className="work-cover">
      <video
        ref={ref}
        src={video}
        poster={capa}
        muted
        loop
        playsInline
        controls={reduced}
        preload="metadata"
        aria-label={`Vídeo do projeto ${nome}`}
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
      />
      {!reduced && (
        <button type="button" className="media-toggle" onClick={alternar} aria-label={tocando ? "Pausar vídeo" : "Reproduzir vídeo"}>
          {tocando ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
