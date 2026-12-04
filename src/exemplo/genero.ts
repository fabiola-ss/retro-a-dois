/* Concordância de gênero dos textos da Retrô.
   - "padrao": casal com homem e quem recebe é homem (juntos, sozinho, nós dois)
   - "ela": casal misto e quem recebe é mulher (juntos, sozinha, nós dois)
   - "elas": casal de duas mulheres (juntas, sozinha, nós duas) */

import { RETRO } from "./dados";

import type { Linguagem } from "./linguagem";

export type { Linguagem };
export { LINGUAGENS } from "./linguagem";

const lingua = (): Linguagem => RETRO.linguagem ?? "padrao";

/** Quem recebe a Retrô é mulher? (sozinha) */
export const elaRecebe = () => lingua() !== "padrao";
/** O casal é de duas mulheres? (juntas, nós duas) */
export const casalDelas = () => lingua() === "elas";

export const sozinho = () => (elaRecebe() ? "sozinha" : "sozinho");

/** Ajusta textos já prontos (inclusive os que o cliente escreveu) para o feminino plural. */
export function concordar(texto: string): string {
  return casalDelas() ? fem(texto) : texto;
}

function fem(texto: string): string {
  return texto
    .replace(/\bjuntos\b/g, "juntas")
    .replace(/\bum ao outro\b/g, "uma à outra")
    .replace(/\bJuntos\b/g, "Juntas")
    .replace(/\bJUNTOS\b/g, "JUNTAS")
    .replace(/\bnós dois\b/gi, (m) => (m[0] === "N" ? "Nós duas" : "nós duas"))
    .replace(/\b(v|V)ocês dois\b/g, "$1ocês duas")
    .replace(/\bpara dois\b/g, "para duas")
    .replace(/\bos dois\b/g, "as duas")
    .replace(/\bOs dois\b/g, "As duas");
}

/** Passa a concordância em todos os textos da Retrô de um cliente (menos links de fotos e áudios). */
export function concordarDados<T>(dados: T): T {
  const ling = (dados as { linguagem?: Linguagem }).linguagem;
  if (ling !== "elas") return dados;
  const anda = (v: unknown): unknown => {
    if (typeof v === "string")
      return /^(https?:|blob:|data:|idb:)/.test(v) ? v : fem(v);
    if (Array.isArray(v)) return v.map(anda);
    if (v && typeof v === "object" && !(v instanceof Date))
      return Object.fromEntries(
        Object.entries(v).map(([k, x]) => [k, anda(x)]),
      );
    return v;
  };
  return anda(dados) as T;
}
