/* Retrô de exemplo para Portugal: mesmo formato e mesmas fotografias,
   com um casal e uma história em português de Portugal. */

import { EXEMPLO, type Retro } from "./dados";
import { FOTOS as F } from "./fotos";

const spotify = (q: string) =>
  `https://open.spotify.com/search/${encodeURIComponent(q)}`;

export const EXEMPLO_PT: Retro = {
  ...EXEMPLO,
  de: "Inês",
  para: "Tiago",
  anoJuntos: "o 4º ano juntos",

  numeros: [
    { valor: 365, rotulo: "dias juntos" },
    { valor: 1284, rotulo: "fotografias na galeria" },
    { valor: 3, rotulo: "viagens" },
    { valor: 47, rotulo: "pequenos-almoços de domingo" },
    { valor: 1, rotulo: "cão adotado: o Bolacha" },
  ],

  musica: {
    titulo: "Amar pelos dois",
    artista: "Salvador Sobral",
    detalhe: "Tocou 312 vezes no carro. Ninguém a saltou.",
    spotify: spotify("Amar pelos dois Salvador Sobral"),
  },

  playlist: [
    {
      titulo: "Amar pelos dois",
      artista: "Salvador Sobral",
      momento: "a viagem inteira até à Serra da Estrela",
    },
    {
      titulo: "Desfado",
      artista: "Ana Moura",
      momento: "a primeira noite na casa nova",
    },
    {
      titulo: "Anda Comigo Ver os Aviões",
      artista: "Os Azeitonas",
      momento: "o jantar surpresa de julho",
    },
    {
      titulo: "A Minha Casinha",
      artista: "Xutos & Pontapés",
      momento: "o karaoke no aniversário da Inês",
    },
    {
      titulo: "Porto Sentido",
      artista: "Rui Veloso",
      momento: "a que o Tiago canta mal",
    },
  ],

  lugar: {
    nome: "Óbidos",
    regiao: "Oeste",
    quando: "julho de 2026",
    frase:
      "Onde a bateria do telemóvel acabou no primeiro dia e, mesmo assim, foi a melhor semana do ano.",
    fotos: [
      { cena: F.portal, legenda: "a porta da vila" },
      { cena: F.parque, legenda: "o jardim, outra vez" },
      { cena: F.castelo, legenda: "o castelo" },
    ],
  },

  mesFeliz: {
    mes: 0,
    nome: "Janeiro",
    frase:
      "A escapadinha à Serra da Estrela e o aniversário da Inês. Houve bolo, houve frio e houve muitas gargalhadas.",
    fotos: [
      { cena: F.neve, legenda: "neve!" },
      { cena: F.festa, legenda: "o aniversário" },
      { cena: F.parque, legenda: "o passeio" },
    ],
  },

  caos: {
    titulo: "A mudança de março",
    itens: [
      "3 dias sem frigorífico",
      "1 sofá que não passou na porta",
      "1 pizza comida no chão da sala",
      "0 discussões sérias (quase)",
    ],
    carimbo: "Sobrevivemos",
    foto: { cena: F.chave, legenda: "a chave da casa nova" },
  },

  frase: {
    texto: "Estou quase a chegar.",
    quem: "Inês",
    vezes: "umas 200 vezes",
    verdade: "Vezes em que era verdade: 0.",
    conversa: [
      { de: "Inês", texto: "Estou quase a chegar!", hora: "19:02" },
      { de: "Inês", texto: "Estou mesmo quase, juro", hora: "19:41" },
      {
        de: "Tiago",
        texto: "Inês, a tua localização ainda mostra a tua casa",
        hora: "19:43",
      },
      { de: "Inês", texto: "Estou quase a chegar.", hora: "20:15" },
    ],
  },

  mural: [
    { cena: F.casa, legenda: "domingo em casa" },
    { cena: F.maos, legenda: "de mãos dadas" },
    { cena: F.pacoca, legenda: "o dia em que o Bolacha chegou" },
    { cena: F.formatura, legenda: "a licenciatura dela" },
    { cena: F.anel, legenda: "o anel" },
    { cena: F.beijo, legenda: "nós" },
  ],

  comeco: [
    {
      data: "março de 2021",
      titulo: "O primeiro encontro",
      texto: "Um café que se tornou jantar, que se tornou cinco horas de conversa.",
      cena: F.antes,
    },
    {
      data: "setembro de 2021",
      titulo: "O primeiro “amo-te”",
      texto: "Dito sem querer, a meio de um filme. Ninguém se lembra do filme.",
      cena: F.bar,
    },
    {
      data: "fevereiro de 2022",
      titulo: "Começámos a namorar",
      texto: "No dia 14, porque a Inês achava piroso e o Tiago achava perfeito.",
      cena: F.shopping,
    },
    {
      data: "março de 2026",
      titulo: "A casa nova",
      texto: "Um sofá, duas escovas de dentes e o Bolacha.",
      cena: F.chave,
    },
  ],

  antesDepois: {
    antes: { cena: F.antes, legenda: "2021" },
    depois: { cena: F.festa, legenda: "2026" },
    frase: "Cinco anos depois, o mesmo sorriso. O cabelo do Tiago, nem por isso.",
  },

  top5: {
    titulo: "Os nomes carinhosos mais usados",
    itens: [
      { nome: "Amor", vezes: 1840 },
      { nome: "Mor", vezes: 1210 },
      { nome: "Fofinho", vezes: 760 },
      { nome: "Bolachinha (era do cão)", vezes: 410 },
      { nome: "Ó tu", vezes: 95 },
    ],
  },

  quiz: [
    {
      pergunta: "Quem adormece primeiro a ver um filme?",
      resposta: "Tiago",
      piada: "Em 9 de cada 10 filmes. O décimo era de terror.",
    },
    {
      pergunta: "Quem se esquece de onde deixou as chaves?",
      resposta: "Inês",
      piada: "Estão sempre na mala. Sempre.",
    },
    {
      pergunta: "Quem pede desculpa primeiro?",
      resposta: "Tiago",
      piada: "Mas é a Inês que manda o meme que faz as pazes.",
    },
    {
      pergunta: "Quem escolhe o restaurante?",
      resposta: "Inês",
      piada: "Depois de 40 minutos de “tanto faz”.",
    },
  ],

  premios: [
    {
      categoria: "Melhor cozinheiro",
      vencedor: "Tiago",
      motivo: "pela lasanha que quase correu bem",
    },
    {
      categoria: "Pior DJ do carro",
      vencedor: "Inês",
      motivo: "312 vezes a mesma música",
    },
    {
      categoria: "Maior drama por causa de um mosquito",
      vencedor: "Os dois",
      motivo: "às 3h da manhã, de chinelo na mão",
    },
    {
      categoria: "Melhor companhia",
      vencedor: "Bolacha",
      motivo: "foi ele que vos adotou",
    },
  ],

  recados: [
    {
      de: "Rita",
      quem: "irmã da Inês",
      texto:
        "Vocês são o casal mais caótico e mais lindo que conheço. Obrigada por me deixarem ir de pendura em todas as viagens.",
    },
    {
      de: "Duarte",
      quem: "melhor amigo do Tiago",
      texto: "Tiago, nunca te vi tão feliz. Inês, cuida dele. E do Bolacha.",
    },
    {
      de: "Dona Fátima",
      quem: "mãe do Tiago",
      texto:
        "Que esta casa nova seja cheia de amor. E de netos! Mas sem pressa.",
    },
  ],

  vales: [
    {
      titulo: "Um pequeno-almoço na cama",
      detalhe: "com torradas e sumo de laranja",
    },
    { titulo: "Uma massagem", detalhe: "de 20 minutos, sem resmungar" },
    { titulo: "Um jantar", detalhe: "no restaurante que escolheres" },
  ],

  pergunta: {
    texto: "Queres passar 2027 comigo?",
    pedido: "Tiago, queres casar comigo?",
    resposta: "Eu sabia.",
  },

  mesAMes: [
    {
      mes: "Janeiro",
      frase: "Neve na Serra da Estrela e o aniversário da Inês.",
      cena: F.neve,
    },
    {
      mes: "Fevereiro",
      frase: "Quatro anos de namoro e um beijo que ainda dá borboletas.",
      cena: F.beijo,
    },
    {
      mes: "Março",
      frase: "A mudança. O frigorífico. O sofá. Sobrevivemos.",
      cena: F.chave,
    },
    {
      mes: "Abril",
      frase: "O Bolacha chegou e tornou-se o dono da casa.",
      cena: F.pacoca,
    },
    {
      mes: "Maio",
      frase: "Passeio de domingo, de mãos dadas, sem pressa.",
      cena: F.maos,
    },
    {
      mes: "Junho",
      frase: "O casamento da Rita. A Inês apanhou o ramo.",
      cena: F.festa2,
    },
    {
      mes: "Julho",
      frase: "Férias em Óbidos e a promessa de viajar mais.",
      cena: F.portal,
    },
    {
      mes: "Agosto",
      frase: "Uma tarde na Sé e um gelado a meias.",
      cena: F.catedral,
    },
    {
      mes: "Setembro",
      frase: "Fim do verão e um dia inteiro no jardim.",
      cena: F.parque,
    },
    {
      mes: "Outubro",
      frase: "A licenciatura da Inês. Houve traje, houve lágrimas e houve festa.",
      cena: F.formatura,
    },
    {
      mes: "Novembro",
      frase: "As alianças chegaram. O resto ainda é segredo.",
      cena: F.aliancas,
    },
    {
      mes: "Dezembro",
      frase: "E chegou a hora de recordar tudo isto.",
      cena: F.festa,
    },
  ],

  motivos: [
    "a forma como cantas mal no carro",
    "o teu café de domingo",
    "rires-te das minhas piadas sem graça",
    "dares-me a mão no avião",
    "o teu abraço depois de um dia mau",
    "saberes de cor o meu pedido no take-away",
    "a forma como falas com o Bolacha",
    "esperares por mim mesmo quando digo 'estou quase a chegar'",
    "a tua paciência com a minha desarrumação",
    "seres a minha casa, em qualquer lugar",
    "o teu cheiro na camisola que te roubei",
    "acreditares em mim antes de eu própria acreditar",
  ],

  primeiras: [
    "Primeira viagem só nós dois",
    "Primeiro apartamento juntos",
    "Primeiro Natal com a família dele",
    "Primeira planta que não morreu",
    "Primeira discussão por causa do ar condicionado",
    "Primeiro animal de estimação da família",
  ],

  mapa: {
    lugares: ["Lisboa", "Sintra", "Serra da Estrela", "Óbidos", "Comporta"],
    km: 1240,
  },

  cardapio: {
    restaurante: "o japonês ao virar da esquina",
    prato: "lasanha (quase) perfeita do Tiago",
    delivery: "pizza de chouriço, sem cebola para a Inês",
    sobremesa: "pastéis de nata no sofá",
    drink: "a bica das 7h da manhã",
  },

  previsao: [
    {
      mes: "Janeiro",
      tempo: "arcoiris",
      texto: "Neve na Serra da Estrela. Índice de felicidade: máximo.",
    },
    {
      mes: "Fevereiro",
      tempo: "sol",
      texto: "Sol, com aguaceiros de ciúmes ao fim da tarde.",
    },
    {
      mes: "Março",
      tempo: "tempestade",
      texto: "Tempestade de caixas de mudanças. Alerta de sofá preso na porta.",
    },
    {
      mes: "Outubro",
      tempo: "nublado",
      texto: "Nublado, com probabilidade de lasanha queimada.",
    },
  ],

  contrato: [
    "Lavar a loiça às terças e quintas, sem resmungar.",
    "Não contar o final da série que estamos a ver juntos.",
    "Dividir a última fatia de pizza, sempre.",
    "Uma viagem nova por ano, nem que seja à terra ao lado.",
    "Dizer 'amo-te' antes de dormir, mesmo chateados.",
  ],

  videos: [
    { src: "../../videos/praia.mp4", legenda: "o primeiro mergulho do ano" },
    { src: "../../videos/pacoca.mp4", legenda: "o Bolacha a conhecer a casa" },
  ],

  sonhos: [
    "Ver neve outra vez",
    "Acertar na receita da lasanha",
    "Um irmão para o Bolacha",
  ],

  carta: [
    "Tiago,",
    "se pudesse escolher outra vez cada dia deste ano, escolhia-te em todos. Até no do frigorífico avariado.",
    "Obrigada por te rires comigo quando tudo corre mal e por me dares a mão quando corre bem.",
    "2026 foi nosso. Que 2027 seja ainda melhor.",
    "Amo-te.",
  ],

  creditos: [
    ["Protagonistas", "Inês e Tiago"],
    ["Participação especial", "Bolacha"],
    ["Banda sonora", "Amar pelos dois, Salvador Sobral"],
    ["Locais de filmagem", "Óbidos, o apartamento novo e o banco do carro"],
    ["Guarda-roupa", "a camisola que ela lhe roubou"],
    ["Realização", "o vosso amor"],
  ],
};
