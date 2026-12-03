/* Aviso de cookies das páginas de Portugal (RGPD).
   O Meta Pixel só carrega depois de "Aceitar"; a escolha fica guardada no navegador. */

import { useState } from "react";

const CHAVE = "retro-cookies";

function escolhaGuardada(): string | null {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

export function AvisoCookies({ privacidade }: { privacidade: string }) {
  const [aberto, setAberto] = useState(() => escolhaGuardada() === null);
  if (!aberto) return null;

  const escolher = (sim: boolean) => {
    try {
      localStorage.setItem(CHAVE, sim ? "sim" : "nao");
    } catch {
      /* sem armazenamento: vale só para esta visita */
    }
    if (sim)
      (window as unknown as { carregarPixel?: () => void }).carregarPixel?.();
    setAberto(false);
  };

  const botao = {
    font: "inherit",
    fontWeight: 600,
    fontSize: 14,
    padding: "10px 16px",
    borderRadius: 999,
    cursor: "pointer",
    border: "2px solid #FBF6EF",
  } as const;

  return (
    <div
      role="dialog"
      aria-label="Cookies"
      style={{
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 1000,
        maxWidth: 520,
        margin: "0 auto",
        background: "#1C1416",
        color: "#FBF6EF",
        borderRadius: 20,
        padding: "16px 18px",
        boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
        fontFamily: "Outfit, system-ui, sans-serif",
        fontSize: 14,
        lineHeight: 1.45,
      }}
    >
      <p style={{ margin: 0 }}>
        Usamos cookies de medição (Meta) para perceber se os nossos anúncios
        funcionam. Só são ativados se aceitares.{" "}
        <a href={privacidade} style={{ color: "#FFD23F" }}>
          Política de privacidade
        </a>
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button
          type="button"
          onClick={() => escolher(true)}
          style={{ ...botao, background: "#FFD23F", color: "#1C1416", borderColor: "#FFD23F" }}
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => escolher(false)}
          style={{ ...botao, background: "transparent", color: "#FBF6EF" }}
        >
          Recusar
        </button>
      </div>
    </div>
  );
}
