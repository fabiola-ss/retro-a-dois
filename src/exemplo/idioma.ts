/* Idioma da Retrô: português do Brasil (padrão) ou de Portugal.
   No modo "pt", os textos fixos da Retrô passam para português de Portugal:
   - na tela, um observador troca as frases assim que elas aparecem;
   - fora da tela (imagens geradas, mensagens, alertas), o código usa t(). */

export type Idioma = "br" | "pt";

export let IDIOMA: Idioma = "br";

export function usarIdioma(i: Idioma) {
  IDIOMA = i;
  if (typeof document !== "undefined")
    document.documentElement.lang = i === "pt" ? "pt-PT" : "pt-BR";
}

/* frase do Brasil → frase de Portugal (as mais longas primeiro) */
const FRASES: [string | RegExp, string][] = [
  ["Toque no envelope para abrir · use o som ligado", "Toca no envelope para abrir · liga o som"],
  ["Veja em outro tema de cores", "Vê noutro tema de cores"],
  ["Arraste pelos 12 meses →", "Arrasta pelos 12 meses →"],
  ["Arraste para o lado →", "Arrasta para o lado →"],
  ["A música do ano de vocês foi", "A música do vosso ano foi"],
  ["Por onde vocês andaram", "Por onde andaram"],
  ["Tudo que estava no rolo da câmera", "Tudo o que estava na galeria do telemóvel"],
  ["Toque numa foto para ver de perto", "Toca numa fotografia para ver de perto"],
  ["Toque para abrir", "Toca para abrir"],
  ["Ache os pares", "Encontra os pares"],
  ["Recados de quem ama vocês", "Recados de quem vos ama"],
  ["Tirar um bilhete do pote", "Tirar um bilhete do pote"],
  ["Tire um bilhete do pote", "Tira um bilhete do pote"],
  ["toque no pote", "toca no pote"],
  ["E ainda tem motivo que não cabe num pote.", "E ainda há motivos que não cabem num pote."],
  ["Três desejos para o próximo capítulo de vocês.", "Três desejos para o vosso próximo capítulo."],
  ["se comprometem a:", "comprometem-se a:"],
  ["Assine aqui com o dedo", "Assina aqui com o dedo"],
  ["Uma carta para você", "Uma carta para ti"],
  ["Um presente dentro do presente", "Uma prenda dentro da prenda"],
  ["Raspe os seus vales", "Raspa os teus vales"],
  ["raspe aqui", "raspa aqui"],
  ["Escreva o que você sentiu", "Escreve o que sentiste"],
  ["ou mande um áudio", "ou envia um áudio"],
  ["Enviar pelo WhatsApp", "Enviar por WhatsApp"],
  ["Responda para", "Responde a"],
  [/^Sua vez,$/, "A tua vez,"],
  ["Compartilhar nos stories", "Partilhar nas stories"],
  ["Gerando…", "A gerar…"],
  ["Imagem salva", "Imagem guardada"],
  ["Assistir de novo", "Ver outra vez"],
  ["Feito com Retrô a Dois · Monte a de vocês", "Feito com Retrô a Dois · Cria a vossa"],
  ["Abrindo…", "A abrir…"],
  ["Pausar o modo assistir", "Pausar o modo ver"],
  ["Assistir sozinh", "Ver sozinh"],
  [/^Assistir$/, "Ver"],
  ["Desligar a trilha sonora", "Desligar a banda sonora"],
  ["Ligar a trilha sonora", "Ligar a banda sonora"],
  ["A trilha sonora de", "A banda sonora de"],
  [/^Trilha sonora$/, "Banda sonora"],
  [/^Locações$/, "Locais de filmagem"],
  [/^Figurino$/, "Guarda-roupa"],
  [/^Estrelando$/, "Protagonistas"],
  [/^Direção$/, "Realização"],
  ["o amor de vocês", "o vosso amor"],
  ["Apagar e gravar de novo", "Apagar e gravar outra vez"],
  ["Jogar de novo", "Jogar outra vez"],
  ["Ver foto:", "Ver fotografia:"],
  ["Abrir o prêmio de", "Abrir o prémio de"],
  ["Prêmios do ano", "Prémios do ano"],
  ["O ano em fotos", "O ano em fotografias"],
  [/^Cardápio$/, "Ementa"],
  ["Delivery mais pedido", "Entrega mais pedida"],
  ["Drink da casa", "Bebida da casa"],
  ["Concordância total. Conhecem um ao outro de cor.", "Concordância total. Conhecem-se de cor."],
  ["Quase sempre na mesma página. O resto vocês resolvem em", "Quase sempre em sintonia. O resto resolvem em"],
  ["Hmm. Vocês precisam de mais cafés de domingo.", "Hmm. Precisam de mais cafés de domingo."],
  ["Vocês combinam em tudo.", "Combinam em tudo."],
  ["Mínima de 0 brigas sérias.", "Mínima de 0 discussões sérias."],
  ["Abrir o presente de", "Abrir a prenda de"],
  [/^pet: /, "animal de estimação: "],
  ["fotos no rolo da câmera", "fotografias na galeria"],
  ["a retrospectiva do casal", "a retrospetiva do casal"],
  ["Não deu para usar o microfone. Você pode responder por escrito.", "Não foi possível usar o microfone. Podes responder por escrito."],
  ["Acabei de ver a nossa Retrô. Eu te amo!", "Acabei de ver a nossa Retrô. Amo-te!"],
  ["eu não acredito que você fez isso…", "não acredito que fizeste isto…"],
  ["Nossa Retrô", "A nossa Retrô"],
  ["Áudio salvo. É só mandar para", "Áudio guardado. É só enviar a"],
  [" no WhatsApp.", " por WhatsApp."],
  ["Quer passar", "Queres passar"],
  ["quer casar comigo?", "queres casar comigo?"],
];

/** Passa um texto para o idioma da Retrô (no Brasil, devolve igual). */
export function t(texto: string): string {
  if (IDIOMA !== "pt" || !texto) return texto;
  /* os espaços das pontas ficam de fora, para as frases exatas (^…$) baterem */
  const [, antes = "", miolo = "", depois = ""] =
    /^(\s*)([\s\S]*?)(\s*)$/.exec(texto) ?? [];
  let out = miolo;
  for (const [de, para] of FRASES)
    out = typeof de === "string" ? out.split(de).join(para) : out.replace(de, para);
  return antes + out + depois;
}

const ATRIBUTOS = ["aria-label", "placeholder", "title", "alt"];

function traduzirNo(n: Node) {
  if (n.nodeType === Node.TEXT_NODE) {
    const novo = t(n.nodeValue ?? "");
    if (novo !== n.nodeValue) n.nodeValue = novo;
    return;
  }
  if (n.nodeType !== Node.ELEMENT_NODE) return;
  const el = n as Element;
  for (const a of ATRIBUTOS) {
    const v = el.getAttribute(a);
    if (v) {
      const novo = t(v);
      if (novo !== v) el.setAttribute(a, novo);
    }
  }
  el.childNodes.forEach(traduzirNo);
}

/** Mantém a página inteira traduzida, inclusive o que aparecer depois. */
export function traduzirPagina() {
  if (IDIOMA !== "pt") return;
  traduzirNo(document.body);
  new MutationObserver((lista) => {
    for (const m of lista) {
      if (m.type === "characterData") traduzirNo(m.target);
      else if (m.type === "attributes") traduzirNo(m.target);
      else m.addedNodes.forEach(traduzirNo);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATRIBUTOS,
  });
}
