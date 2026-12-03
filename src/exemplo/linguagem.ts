/* Opções de concordância dos textos (arquivo leve, sem os dados do exemplo). */

export type Linguagem = "padrao" | "ela" | "elas";

export const LINGUAGENS: { id: Linguagem; nome: string }[] = [
  { id: "padrao", nome: "Padrão (juntos, sozinho)" },
  { id: "ela", nome: "Ela recebe (sozinha, juntos)" },
  { id: "elas", nome: "Duas mulheres (juntas)" },
];
