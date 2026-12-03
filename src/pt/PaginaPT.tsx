import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Calendar,
  Camera,
  Check,
  Clock,
  Heart,
  HelpCircle,
  Infinity as InfinityIcon,
  Lock,
  MapPin,
  MessageCircle,
  Minus,
  Music,
  Plus,
  QrCode,
  Send,
  ShieldCheck,
  Star,
  Mail,
  Maximize2,
  X,
} from "lucide-react";

import { Ilustracao } from "../exemplo/arte";
import { FOTOS } from "../exemplo/fotos";
import { evento } from "../pixel";

/* Versão para Portugal: preço único (a Retrô Inesquecível) e checkout da Hotmart. */
const PRECO = "19,00";
const CHECKOUT = "https://pay.hotmart.com/TROCAR-PELO-LINK"; // link da Hotmart

const iniciarCompra = () =>
  evento("AddToCart", {
    content_name: "Retrô a Dois · Portugal",
    value: 19,
    currency: "EUR",
  });

/* ------------------------------------------------------------------ */

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fica true (uma vez) quando o elemento entra na tela. */
function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Texto que se digita sozinho quando aparece na tela. */
function TypeLine({ text }: { text: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.6);
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (!prefersReduced()) setN(0);
  }, []);
  useEffect(() => {
    if (!inView || n >= text.length) return;
    const t = window.setTimeout(() => setN((v) => v + 1), n === 0 ? 500 : 42);
    return () => window.clearTimeout(t);
  }, [inView, n, text.length]);
  return <span ref={ref}>{text.slice(0, n)}</span>;
}

/** Preço que sobe de 0 até o valor quando aparece na tela. */
function CountPrice({ value }: { value: string }) {
  const target = Math.round(parseFloat(value.replace(",", ".")) * 100);
  const [ref, inView] = useInView<HTMLSpanElement>(0.5);
  const [cents, setCents] = useState(target);
  useEffect(() => {
    if (!prefersReduced()) setCents(0);
  }, []);
  useEffect(() => {
    if (!inView || prefersReduced()) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      setCents(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);
  return <span ref={ref}>{(cents / 100).toFixed(2).replace(".", ",")}</span>;
}

/** Barra fixa no rodapé do celular, que aparece depois do topo da página. */
function MobileBar() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const targets = ["topo", "previa", "planos", "fim"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) visible.set(e.target, e.isIntersecting);
      setOn(![...visible.values()].some(Boolean));
    });
    targets.forEach((t) => {
      visible.set(t, false);
      io.observe(t);
    });
    return () => io.disconnect();
  }, []);
  return (
    <div className={`ra-mbar${on ? " on" : ""}`} aria-hidden={!on}>
      <div className="ra-mbar__txt">
        <b>Só 19 €</b>
        <span>Pronta em até 48 horas</span>
      </div>
      <a href="#planos" className="ra-btn" tabIndex={on ? 0 : -1}>
        Quero a minha
      </a>
    </div>
  );
}

/** Quantos dias faltam para o Natal (ou para a Passagem de Ano, depois do Natal). */
function diasParaAData(): { dias: number; data: "Natal" | "Passagem de Ano" } | null {
  const hoje = new Date();
  const meiaNoite = new Date(
    hoje.getFullYear(),
    hoje.getMonth(),
    hoje.getDate(),
  );
  const ano = hoje.getFullYear();
  const natal = new Date(ano, 11, 25);
  const reveillon = new Date(ano, 11, 31);
  const dia = 86400000;
  if (meiaNoite < natal)
    return { dias: Math.round((+natal - +meiaNoite) / dia), data: "Natal" };
  if (meiaNoite < reveillon)
    return {
      dias: Math.round((+reveillon - +meiaNoite) / dia),
      data: "Passagem de Ano",
    };
  return null;
}

const FALTAM = diasParaAData();
const FALTAM_TXT = FALTAM
  ? `Faltam ${FALTAM.dias} ${FALTAM.dias === 1 ? "dia" : "dias"} para ${FALTAM.data === "Natal" ? "o Natal" : "a Passagem de Ano"}`
  : "";
const STRIP = [FALTAM_TXT, "Entrega em 48 horas"].filter(Boolean).join(" · ");

export function RetroADoisPT() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("ra-anim");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    el.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  /* barrinha de progresso de leitura, abaixo do menu */
  useEffect(() => {
    const bar = root.current?.querySelector<HTMLElement>(".ra-progress i");
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ra" ref={root}>
      <div className="ra-strip">{STRIP}</div>
      <Nav />
      <main>
        <Hero />
        <Identificacao />
        <Previa />
        <ComoFunciona />
        <div className="ra-dark">
          <Shape style={{ top: 40, left: -60 }} />
          <Shape style={{ top: 40, right: -60 }} />
          <Planos />
          <Capsula />
        </div>
        <GarantiaPrazo />
        <Faq />
      </main>
      <div className="ra-dark">
        <Shape style={{ top: 60, left: -70 }} />
        <Shape style={{ top: 60, right: -70 }} />
        <CtaFinal />
      </div>
      <MobileBar />
    </div>
  );
}

/* ---------------------------- navegação ---------------------------- */

function LogoMark() {
  /* coração com o símbolo de rebobinar: voltar no ano de vocês */
  return (
    <svg className="ra-logo__mark" viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 35 C8 27 3 20 3 13.5 A8.5 8.5 0 0 1 20 9.5 A8.5 8.5 0 0 1 37 13.5 C37 20 32 27 20 35Z"
        fill="#D7263D"
      />
      <path
        d="M19.5 14 L12 19.5 L19.5 25Z M28 14 L20.5 19.5 L28 25Z"
        fill="#FFD23F"
      />
    </svg>
  );
}

function Nav() {
  return (
    <header className="ra-nav">
      <div className="ra-wrap ra-nav__in">
        <a href="#topo" className="ra-logo" aria-label="Retrô a Dois, início">
          <LogoMark />
          Retrô a Dois
        </a>
        <nav aria-label="Seções">
          <ul className="ra-nav__links">
            <li>
              <a href="#como-funciona">Como funciona</a>
            </li>
            <li>
              <a href="#previa">Vê um exemplo</a>
            </li>
            <li>
              <a href="#planos">Preço</a>
            </li>
            <li>
              <a href="#duvidas">Dúvidas</a>
            </li>
          </ul>
        </nav>
        <a href="#planos" className="ra-btn">
          Quero a minha
        </a>
      </div>
      <div className="ra-progress" aria-hidden="true">
        <i />
      </div>
    </header>
  );
}

/* ------------------------------ hero ------------------------------ */

const TILES: {
  x: string;
  y: number;
  bg: string;
  fg: string;
  icon: ReactNode;
  label?: string;
}[] = [
  {
    x: "9%",
    y: 90,
    bg: "#D7263D",
    fg: "#fff",
    icon: <Music size={30} strokeWidth={2.4} />,
    label: "Música",
  },
  {
    x: "23%",
    y: 10,
    bg: "#FFD23F",
    fg: "#1C1416",
    icon: <Camera size={30} strokeWidth={2.4} />,
    label: "Fotografias",
  },
  {
    x: "39%",
    y: 150,
    bg: "#F7A1B5",
    fg: "#1C1416",
    icon: <MapPin size={30} strokeWidth={2.4} />,
    label: "Lugares",
  },
  {
    x: "61%",
    y: 150,
    bg: "#D7263D",
    fg: "#fff",
    icon: <Heart size={30} strokeWidth={2.4} />,
    label: "Carta",
  },
  {
    x: "77%",
    y: 10,
    bg: "#1C1416",
    fg: "#FFD23F",
    icon: <MessageCircle size={30} strokeWidth={2.4} />,
  },
  {
    x: "91%",
    y: 90,
    bg: "#FFD23F",
    fg: "#1C1416",
    icon: <Calendar size={30} strokeWidth={2.4} />,
  },
];

function IsoTile({
  bg,
  fg,
  icon,
}: {
  bg: string;
  fg: string;
  icon: ReactNode;
}) {
  return (
    <div className="ra-tile__float">
      <svg
        viewBox="0 0 200 150"
        width="100%"
        aria-hidden="true"
        style={{ display: "block" }}
      >
        <polygon points="100,20 190,66 100,112 10,66" fill="#FFFDF9" />
        <polygon points="10,66 100,112 100,132 10,86" fill="#E9DCCB" />
        <polygon points="100,112 190,66 190,86 100,132" fill="#F3EADD" />
        <ellipse cx="100" cy="74" rx="40" ry="20" fill="#F3EADD" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "6%",
          transform: "translateX(-50%)",
          width: "42%",
          aspectRatio: "1",
          borderRadius: "30%",
          background: bg,
          color: fg,
          display: "grid",
          placeItems: "center",
        }}
      >
        {icon}
      </div>
    </div>
  );
}

const HERO_WORDS =
  "Transforma o vosso ano numa retrospetiva que dá vontade de ver".split(
    " ",
  );

/* "mil vezes." vira uma contagem que se escreve sozinha, uma vez só */
const CONTAGEM = ["10 vezes.", "100 vezes.", "mil vezes.", "infinitas vezes."];
const CONTAGEM_FINAL = CONTAGEM[CONTAGEM.length - 1]!;

function HeroCount() {
  const [text, setText] = useState(CONTAGEM_FINAL);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (prefersReduced()) return;
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((r) => {
        timers.push(window.setTimeout(r, ms));
      });

    (async () => {
      setText("");
      setTyping(true);
      await wait(1500);
      let current = "";
      for (let w = 0; w < CONTAGEM.length; w++) {
        const word = CONTAGEM[w]!;
        /* apaga só até a parte em comum: "10" vira "100" sem apagar tudo */
        let common = 0;
        while (common < current.length && current[common] === word[common])
          common++;
        for (let i = current.length; i > common; i--) {
          if (cancelled) return;
          current = current.slice(0, i - 1);
          setText(current);
          await wait(38);
        }
        if (current.length && common === 0) await wait(180);
        for (let i = common + 1; i <= word.length; i++) {
          if (cancelled) return;
          current = word.slice(0, i);
          setText(current);
          await wait(75);
        }
        if (w < CONTAGEM.length - 1) await wait(900);
      }
      await wait(1200);
      if (!cancelled) setTyping(false);
    })();

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <span className="ra-count-word">
      <span className="ra-count-word__ghost" aria-hidden="true">
        <span className="ra-mark">{CONTAGEM_FINAL}</span>
      </span>
      <span className="ra-count-word__live" aria-hidden="true">
        {text && <span className="ra-mark">{text}</span>}
        {typing && <i className="ra-caret" />}
      </span>
      <span className="sr-only">{CONTAGEM_FINAL}</span>
    </span>
  );
}

function Hero() {
  const celular = useCelular();
  const [aberta, setAberta] = useState(false);
  return (
    <section className="ra-hero" id="topo" data-reveal>
      <div className="ra-wrap">
        <h1 className="ra-h1 ra-words">
          {HERO_WORDS.map((w, k) => (
            <Fragment key={k}>
              <span className="ra-word" style={{ "--w": k } as CSSProperties}>
                {w}
              </span>{" "}
            </Fragment>
          ))}
          <span
            className="ra-word"
            style={{ "--w": HERO_WORDS.length } as CSSProperties}
          >
            <HeroCount />
          </span>
        </h1>
        <p className="ra-lead ra-rise" style={{ "--i": 1 } as CSSProperties}>
          A retrospetiva do casal, com as vossas fotografias, músicas e
          momentos.
        </p>
        <div
          className="ra-hero__cta ra-rise"
          style={{ "--i": 2 } as CSSProperties}
        >
          <a href="#planos" className="ra-btn">
            QUERO A NOSSA RETRÔ <ArrowRight size={20} strokeWidth={2.6} />
          </a>
          <p className="ra-note">Só 19 € · Sem instalar nada</p>
        </div>
      </div>
      {celular ? (
        <div
          className="ra-hero__phone ra-rise"
          style={{ "--i": 3 } as CSSProperties}
        >
          <CelularDemo aberta={aberta} setAberta={setAberta} />
        </div>
      ) : (
        <div className="ra-tiles" aria-hidden="true">
          {TILES.map((t, i) => (
            <div
              key={i}
              className="ra-tile"
              style={{ left: t.x, top: t.y, "--i": i } as CSSProperties}
            >
              <div className="ra-tile__pop">
                <IsoTile bg={t.bg} fg={t.fg} icon={t.icon} />
                {t.label && <span className="ra-tile__label">{t.label}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* -------------------------- identificação -------------------------- */

const PERGUNTAS = [
  "Já deste uma prenda que ficou esquecida no fundo do armário?",
  "Já ficaste sem ideias e acabaste por oferecer um cartão-oferta?",
  "Já sentiste que a prenda não mostrou nem metade do que sentes?",
];

const DECK_MS = 3500;

/** No celular, as perguntas viram um baralho: uma por vez, a próxima surge por cima. */
function QuestionDeck() {
  const [ref, inView] = useInView<HTMLDivElement>(0.5);
  const [deck, setDeck] = useState(false);
  const [q, setQ] = useState(0);

  useEffect(() => {
    if (prefersReduced()) return;
    const mq = window.matchMedia("(max-width: 760px)");
    const sync = () => setDeck(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!deck || !inView) return;
    const t = window.setTimeout(
      () => setQ((n) => (n + 1) % PERGUNTAS.length),
      DECK_MS,
    );
    return () => window.clearTimeout(t);
  }, [deck, inView, q]);

  const n = PERGUNTAS.length;
  return (
    <div data-reveal className="ra-qreveal">
      <div
        ref={ref}
        className={`ra-qwrap ra-rise${deck ? " is-deck" : ""}`}
        style={{ "--i": 1 } as CSSProperties}
      >
        <ul className="ra-questions">
          {PERGUNTAS.map((text, k) => {
            const pos = (k - q + n) % n;
            return (
              <li
                key={text}
                data-pos={deck ? pos : undefined}
                aria-hidden={deck && pos !== 0 ? true : undefined}
                onClick={deck ? () => setQ((v) => (v + 1) % n) : undefined}
              >
                <HelpCircle size={22} strokeWidth={2.4} />
                {text}
              </li>
            );
          })}
        </ul>
        {deck && (
          <div className="ra-qdots">
            {PERGUNTAS.map((text, k) => (
              <button
                key={text}
                type="button"
                aria-label={`Pergunta ${k + 1} de ${n}`}
                aria-current={q === k}
                onClick={() => setQ(k)}
              >
                {q === k && (
                  <i
                    key={q}
                    style={{ "--dur": `${DECK_MS}ms` } as CSSProperties}
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Identificacao() {
  return (
    <section className="ra-sec" aria-labelledby="ident-t">
      <div className="ra-wrap">
        <div className="ra-ident">
          <div data-reveal>
            <h2 id="ident-t" className="ra-h2 ra-rise">
              Todos os anos é a <span className="ra-mark">mesma coisa,</span>{" "}
              não é?
            </h2>
            <p
              className="ra-lead ra-rise"
              style={{ "--i": 1 } as CSSProperties}
            >
              Queres oferecer uma prenda com significado. Mas entras no centro
              comercial e só encontras perfumes, relógios, camisolas… coisas
              que qualquer pessoa poderia oferecer.
            </p>
          </div>
          <QuestionDeck />
        </div>

        <div className="ra-truth" data-reveal>
          <p className="ra-truth__big ra-rise">
            O problema não é o valor da prenda. É que ela não conta a{" "}
            <span className="ra-mark">vossa história.</span>
          </p>
          <p className="ra-lead ra-rise" style={{ "--i": 1 } as CSSProperties}>
            E em 2026 viveram tanta coisa: aquela viagem, aquela discussão
            parva, a música que tocou mil vezes no carro. Está tudo espalhado
            na galeria do telemóvel, à espera de alguém que junte.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- ilustrações ---------------------------- */

type SceneKind = "praia" | "cidade" | "natal" | "estrada" | "casal";

function Scene({ kind }: { kind: SceneKind }) {
  const common = {
    viewBox: "0 0 100 100",
    width: "100%",
    height: "100%",
    preserveAspectRatio: "xMidYMid slice",
  };
  if (kind === "praia")
    return (
      <svg {...common} aria-hidden="true">
        <rect width="100" height="100" fill="#F7A1B5" />
        <circle cx="50" cy="58" r="22" fill="#FFD23F" />
        <rect y="58" width="100" height="42" fill="#D7263D" />
        <rect y="66" width="100" height="4" fill="#B81E32" />
        <rect y="76" width="100" height="4" fill="#B81E32" />
        <path d="M0 88 Q50 80 100 88 V100 H0Z" fill="#F3EADD" />
      </svg>
    );
  if (kind === "cidade")
    return (
      <svg {...common} aria-hidden="true">
        <rect width="100" height="100" fill="#17110F" />
        <circle cx="76" cy="22" r="9" fill="#FBF6EF" />
        <rect x="6" y="48" width="18" height="52" fill="#31251F" />
        <rect x="28" y="34" width="20" height="66" fill="#4D3F3B" />
        <rect x="52" y="54" width="16" height="46" fill="#31251F" />
        <rect x="72" y="42" width="22" height="58" fill="#4D3F3B" />
        {[
          [10, 56],
          [16, 66],
          [32, 42],
          [40, 52],
          [32, 64],
          [56, 62],
          [76, 50],
          [84, 62],
          [76, 74],
          [40, 78],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="4" height="5" fill="#FFD23F" />
        ))}
      </svg>
    );
  if (kind === "natal")
    return (
      <svg {...common} aria-hidden="true">
        <rect width="100" height="100" fill="#FDE3EA" />
        <polygon points="50,14 74,54 26,54" fill="#D7263D" />
        <polygon points="50,32 80,78 20,78" fill="#B81E32" />
        <rect x="45" y="78" width="10" height="12" fill="#4D3F3B" />
        <circle cx="50" cy="14" r="6" fill="#FFD23F" />
        <circle cx="40" cy="60" r="3" fill="#FFD23F" />
        <circle cx="60" cy="68" r="3" fill="#FBF6EF" />
        <circle cx="54" cy="46" r="3" fill="#FBF6EF" />
      </svg>
    );
  if (kind === "estrada")
    return (
      <svg {...common} aria-hidden="true">
        <rect width="100" height="100" fill="#FFD23F" />
        <circle cx="72" cy="30" r="12" fill="#FBF6EF" />
        <path d="M0 62 Q30 40 60 58 T100 52 V100 H0Z" fill="#D7263D" />
        <path d="M0 76 Q40 60 100 74 V100 H0Z" fill="#B81E32" />
        <path d="M44 100 L52 66 L56 66 L68 100Z" fill="#1C1416" />
        <path
          d="M54 72 L55 78 M56 84 L57.5 92"
          stroke="#FFD23F"
          strokeWidth="2"
        />
      </svg>
    );
  return (
    <svg {...common} aria-hidden="true">
      <rect width="100" height="100" fill="#FFD23F" />
      <circle cx="50" cy="40" r="26" fill="#FBF6EF" />
      <circle cx="38" cy="50" r="10" fill="#1C1416" />
      <path d="M20 100 Q22 66 38 64 Q54 66 56 100Z" fill="#1C1416" />
      <circle cx="62" cy="48" r="10" fill="#D7263D" />
      <path d="M44 100 Q46 64 62 62 Q78 64 80 100Z" fill="#D7263D" />
      <path
        d="M50 30 l4 -4 a3 3 0 0 1 4 4 l-8 8 l-8 -8 a3 3 0 0 1 4 -4Z"
        fill="#D7263D"
      />
    </svg>
  );
}

/* --------------------------- como funciona --------------------------- */

function QrDrawing({ size = 64 }: { size?: number }) {
  const cells = [
    "1110111",
    "1010101",
    "1110111",
    "0001000",
    "1101011",
    "0110110",
    "1011101",
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {cells.flatMap((row, y) =>
        row
          .split("")
          .map((c, x) =>
            c === "1" ? (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="1"
                height="1"
                fill="#1C1416"
              />
            ) : null,
          ),
      )}
    </svg>
  );
}

function ComoFunciona() {
  return (
    <section
      className="ra-sec ra-sec--tight-top ra-center"
      id="como-funciona"
      style={{ background: "var(--creme-2)" }}
      aria-labelledby="cf-t"
    >
      <div className="ra-wrap">
        <div data-reveal>
          <span className="ra-pill ra-rise">Como funciona</span>
          <h2
            id="cf-t"
            className="ra-h2 ra-rise"
            style={{ "--i": 1 } as CSSProperties}
          >
            Pronta em 3 passos
          </h2>
        </div>

        <ol
          className="ra-steps"
          data-reveal
          style={{ listStyle: "none", padding: 0 }}
        >
          <li className="ra-step ra-rise">
            <div className="ra-step__ui" data-ui aria-hidden="true">
              <div className="ra-ui-win">
                <div className="ra-ui-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="ra-ui-q">
                  Qual foi a música do vosso ano?
                </div>
                <div className="ra-ui-field">
                  <TypeLine text="Aquela que tocou a viagem inteira" />
                  <span className="ra-ui-caret" />
                </div>
                <div className="ra-ui-photos">
                  <div>
                    <Scene kind="praia" />
                  </div>
                  <div>
                    <Scene kind="cidade" />
                  </div>
                  <div>
                    <Scene kind="casal" />
                  </div>
                  <div className="ra-ui-add">
                    <Plus size={20} strokeWidth={2.6} />
                  </div>
                </div>
              </div>
            </div>
            <h3 className="ra-h3">
              Faz a encomenda e conta a vossa história
            </h3>
            <p>
              Demora uns 10 minutos: envias as fotografias e respondes a
              perguntas divertidas sobre o vosso ano.
            </p>
          </li>

          <li className="ra-step ra-rise" style={{ "--i": 1 } as CSSProperties}>
            <div className="ra-step__ui" data-ui aria-hidden="true">
              <div className="ra-ui-msg">
                <b>Retrô a Dois</b>
                A tua Retrô está pronta! Agora é só entregar:
                <br />
                <span>retroadois.online/ines-e-tiago</span>
              </div>
              <div className="ra-ui-row">
                <span
                  className="ra-ui-row__ic"
                  style={{ background: "#D7263D", color: "#fff" }}
                >
                  <Send size={16} />
                </span>
                Enviado por WhatsApp
                <span className="ra-ui-toggle" />
              </div>
              <div className="ra-ui-row">
                <span
                  className="ra-ui-row__ic"
                  style={{ background: "#FFD23F" }}
                >
                  <Mail size={16} />
                </span>
                Enviado por e-mail
                <span className="ra-ui-toggle" />
              </div>
              <div className="ra-ui-row">
                <span
                  className="ra-ui-row__ic"
                  style={{ background: "#F7A1B5" }}
                >
                  <QrCode size={16} />
                </span>
                Código QR gerado
                <span className="ra-ui-toggle" />
              </div>
            </div>
            <h3 className="ra-h3">Nós montamos a Retrô</h3>
            <p>Em até 48 horas recebes o link pronto no WhatsApp e no e-mail.</p>
          </li>

          <li className="ra-step ra-rise" style={{ "--i": 2 } as CSSProperties}>
            <div className="ra-step__ui" data-ui aria-hidden="true">
              <div className="ra-ui-phone">
                <div className="ra-ui-phone__screen ra-ui-phone__screen--retro">
                  <div className="ra-ui-phone__barra">
                    <i />
                  </div>
                  <span className="ra-ui-phone__kicker">2026 foi o ano de</span>
                  <span className="ra-ui-phone__nomes">
                    Inês <em>&amp;</em> Tiago
                  </span>
                  <div className="ra-ui-phone__polaroid">
                    <div>
                      <Ilustracao cena={FOTOS.neve} />
                    </div>
                    <span>nós dois</span>
                  </div>
                </div>
              </div>
              <div className="ra-ui-qr">
                <QrDrawing />
              </div>
            </div>
            <h3 className="ra-h3">O teu amor abre e emociona-se</h3>
            <p>
              Pelo link ou pelo código QR, diretamente no telemóvel, sem
              instalar nada.
            </p>
          </li>
        </ol>

        <div className="ra-cta-row">
          <a href="#planos" className="ra-btn">
            CRIAR A NOSSA RETRÔ <ArrowRight size={20} strokeWidth={2.6} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- o que tem dentro ------------------------- */

/* ------------------------------ prévia ------------------------------ */

/** true em telas de celular (até 760px). */
function useCelular() {
  const [sim, setSim] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 760px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const f = () => setSim(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return sim;
}

/** Celular com a Retrô de verdade rodando sozinha; ao tocar, abre em tela cheia. */
function CelularDemo({
  aberta,
  setAberta,
}: {
  aberta: boolean;
  setAberta: (v: boolean) => void;
}) {
  const tela = useRef<HTMLSpanElement>(null);
  const [tam, setTam] = useState({ escala: 0.7, altura: 844 });

  /* a Retrô roda num "celular" de 390px de largura, reduzido para caber na moldura */
  useEffect(() => {
    const el = tela.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      if (!e) return;
      const escala = e.contentRect.width / 390;
      setTam({ escala, altura: e.contentRect.height / escala });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!aberta) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberta(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [aberta, setAberta]);

  return (
    <>
      <button
        type="button"
        className="ra-phone ra-phone--real"
        onClick={() => setAberta(true)}
        aria-label="Ver a Retrô de exemplo em ecrã inteiro"
      >
        <span className="ra-phone__screen" ref={tela}>
          <iframe
            src="./exemplo/?demo"
            title="Retrô de exemplo rodando sozinha"
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            style={{
              transform: `scale(${tam.escala})`,
              height: `${tam.altura}px`,
            }}
          />
          <span className="ra-phone__toque">
            <Maximize2 size={14} /> Toca para ver em ecrã inteiro
          </span>
        </span>
      </button>
      {aberta && (
        <div
          className="ra-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Retrô de exemplo"
        >
          <iframe
            src="./exemplo/"
            title="Retrô de exemplo"
            allow="autoplay; microphone"
          />
          <button
            type="button"
            className="ra-modal__fechar"
            onClick={() => setAberta(false)}
            aria-label="Fechar e voltar à página"
          >
            <X size={22} />
          </button>
        </div>
      )}
    </>
  );
}

/* no celular, a Retrô rodando aparece no topo da página; esta seção é só do computador */
function Previa() {
  const celular = useCelular();
  const [aberta, setAberta] = useState(false);
  if (celular) return null;

  return (
    <section
      className="ra-sec ra-sec--tight-top"
      id="previa"
      aria-labelledby="prev-t"
    >
      <div className="ra-wrap ra-demo">
        <div data-reveal>
          <h2 id="prev-t" className="ra-h2 ra-rise">
            Vê como o teu amor a vai <span className="ra-mark">receber</span>
          </h2>
          <p className="ra-lead ra-rise" style={{ "--i": 1 } as CSSProperties}>
            Esta é uma Retrô a sério, a correr sozinha aqui no telemóvel. Abre
            em ecrã inteiro, com som, para veres a experiência completa: do
            envelope aos créditos finais.
          </p>
          <button
            type="button"
            className="ra-btn ra-demo__full ra-rise"
            style={{ "--i": 2 } as CSSProperties}
            onClick={() => setAberta(true)}
          >
            VER EM ECRÃ INTEIRO <ArrowRight size={20} strokeWidth={2.6} />
          </button>
          <p
            className="ra-note ra-demo__hint ra-rise"
            style={{ "--i": 3 } as CSSProperties}
          >
            Exemplo de um casal; a vossa usa as vossas fotografias.
          </p>
        </div>

        <div className="ra-demo__stage">
          <CelularDemo aberta={aberta} setAberta={setAberta} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ preço ------------------------------ */

const INCLUI = [
  "Até 40 fotografias e 29 capítulos",
  "Mês a mês, mapa do ano, quiz, prémios, ementa do casal e playlist",
  "Banda sonora e modo \u201cver sozinho\u201d, como um filme",
  "5 temas de cores à escolha",
  "Jogo da memória, contrato do amor e vídeos do casal",
  "Carta final escrita, em vídeo ou em áudio, com a tua voz",
  "Vales de oferta de raspadinha",
  "Recados de amigos e família",
  "Cápsula do tempo e pergunta final surpresa",
  "Abre no dia que escolheres",
  "Convite com código QR para imprimir",
  "Link + código QR para sempre",
];

function Planos() {
  return (
    <section
      className="ra-sec ra-center"
      id="planos"
      aria-labelledby="pl-t"
      style={{ position: "relative" }}
    >
      <div className="ra-wrap">
        <div data-reveal style={{ position: "relative", zIndex: 1 }}>
          <span className="ra-pill ra-rise">Preço</span>
          <h2
            id="pl-t"
            className="ra-h2 ra-rise"
            style={{ "--i": 1 } as CSSProperties}
          >
            Tudo incluído, num preço só
          </h2>
        </div>
        <div className="ra-plans ra-plans--uma" data-reveal>
          <article className="ra-plan ra-plan--star ra-rise">
            <span className="ra-plan__ic" aria-hidden="true">
              <InfinityIcon size={30} color="#FFD23F" strokeWidth={2.6} />
            </span>
            <h3 className="ra-plan__tag">Retrô a Dois · Inesquecível</h3>
            <p className="ra-plan__price">
              <CountPrice value={PRECO} />
              <small> €</small>
            </p>
            <p className="ra-plan__sub">
              A experiência completa, sem planos nem extras para escolher.
            </p>
            <ul className="ra-plan__list">
              {INCLUI.map((t, fi) => (
                <li key={t} style={{ "--f": fi } as CSSProperties}>
                  <Check size={18} strokeWidth={3} color="#FFD23F" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <a
              href={CHECKOUT}
              className="ra-btn ra-btn--full"
              onClick={iniciarCompra}
            >
              QUERO A NOSSA RETRÔ
            </a>
          </article>
        </div>
        <div className="ra-plans-foot" data-reveal>
          <p className="ra-rise">
            Por menos do que um jantar fora, ofereces uma prenda que mais
            ninguém no mundo poderia oferecer.
          </p>
          <p className="ra-note ra-rise" style={{ "--i": 1 } as CSSProperties}>
            Pagamento seguro com MB WAY ou cartão.
          </p>
          <p className="ra-note ra-rise" style={{ "--i": 2 } as CSSProperties}>
            Vais fazer um pedido de namoro ou de casamento? A Retrô também pode
            terminar com o pedido.{" "}
            <a href="./exemplo/?pedido" className="ra-link">
              Vê como fica
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ cápsula ------------------------------ */

const ABERTURA = new Date(2027, 11, 25, 0, 0, 0);

function useCountdown(target: Date) {
  const [left, setLeft] = useState<{
    d: number;
    h: number;
    m: number;
    s: number;
  } | null>(null);
  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, target.getTime() - Date.now());
      setLeft({
        d: Math.floor(ms / 86400000),
        h: Math.floor(ms / 3600000) % 24,
        m: Math.floor(ms / 60000) % 60,
        s: Math.floor(ms / 1000) % 60,
      });
    };
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [target]);
  return left;
}

function Capsula() {
  const left = useCountdown(ABERTURA);
  const pad = (n: number) => String(n).padStart(2, "0");
  const nums = [
    { v: left ? String(left.d) : "—", l: "dias" },
    { v: left ? pad(left.h) : "—", l: "horas" },
    { v: left ? pad(left.m) : "—", l: "min" },
    { v: left ? pad(left.s) : "—", l: "seg" },
  ];
  return (
    <section
      className="ra-sec"
      style={{ paddingTop: 0 }}
      aria-labelledby="cap2-t"
    >
      <div className="ra-wrap ra-capsule">
        <div data-reveal>
          <span className="ra-pill ra-rise">Cápsula do tempo</span>
          <h2
            id="cap2-t"
            className="ra-h2 ra-rise"
            style={{ "--i": 1, marginTop: 20 } as CSSProperties}
          >
            Uma prenda que continua a emocionar em{" "}
            <span className="ra-mark">2027</span>
          </h2>
          <p className="ra-lead ra-rise" style={{ "--i": 2 } as CSSProperties}>
            O último capítulo pode ser uma mensagem (ou um áudio) trancada até
            à data que escolheres. Até lá, o teu amor só vê um cadeado e uma
            contagem decrescente.
          </p>
          <a
            href={CHECKOUT}
            onClick={iniciarCompra}
            className="ra-btn ra-rise"
            style={{ "--i": 4 } as CSSProperties}
          >
            QUERO A NOSSA RETRÔ{" "}
            <ArrowRight size={20} strokeWidth={2.6} />
          </a>
        </div>
        <div className="ra-count" data-reveal>
          <div className="ra-rise">
            <span className="ra-count__lock" aria-hidden="true">
              <Lock size={36} strokeWidth={2.4} />
            </span>
            <p className="ra-count__label">
              Uma mensagem escrita hoje, que abre no Natal de 2027:
            </p>
            <div
              className="ra-count__nums"
              role="timer"
              aria-label="Contagem decrescente até 25 de dezembro de 2027"
            >
              {nums.map((n) => (
                <div key={n.l} className="ra-count__num">
                  <b key={n.v}>{n.v}</b>
                  <span>{n.l}</span>
                </div>
              ))}
            </div>
            <p className="ra-count__msg">
              <Clock
                size={16}
                style={{ verticalAlign: "-3px", marginRight: 6 }}
              />
              Abre em 25/12/2027, às 00h00
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------- garantia e prazo -------------------------- */

function GarantiaPrazo() {
  return (
    <section className="ra-sec" aria-label="Garantia e prazo">
      <div className="ra-wrap ra-promise" data-reveal>
        <div className="ra-promise__card ra-promise__card--g ra-rise">
          <span className="ra-promise__ic" aria-hidden="true">
            <ShieldCheck size={32} strokeWidth={2.2} />
          </span>
          <h2 className="ra-h2">Ajustes grátis e 14 dias de garantia</h2>
          <p>
            Se a tua Retrô não ficar como imaginaste, ajustamos sem custo. E se
            mesmo assim não gostares, tens 14 dias para pedir o reembolso.
            Simples assim.
          </p>
        </div>
        <div
          className="ra-promise__card ra-promise__card--p ra-rise"
          style={{ "--i": 1 } as CSSProperties}
        >
          <span className="ra-promise__ic" aria-hidden="true">
            <Calendar size={32} strokeWidth={2.2} />
          </span>
          <h2 className="ra-h2">
            {FALTAM ? FALTAM_TXT : "Encomenda hoje, recebe em até 48 horas"}
          </h2>
          <div className="ra-dates">
            <div className="ra-date">
              <i className="ra-date__dot" aria-hidden="true" />
              <b>Hoje</b>
              <span>Fazes a encomenda e contas a vossa história</span>
            </div>
            <div className="ra-date">
              <b>48h</b>
              <span>A Retrô chega pronta ao teu WhatsApp e e-mail</span>
            </div>
          </div>
          <p>
            Quanto mais cedo encomendares, mais tempo sobra para ajustar o que
            quiseres e escolher a melhor forma de a entregar.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- faq -------------------------------- */

const FAQ = [
  {
    q: "Até quando posso encomendar para o Natal?",
    a: "As encomendas feitas até 22/12 ficam prontas antes do Natal (e até 29/12 para a Passagem de Ano). Mas quanto mais cedo encomendares, mais tempo sobra para ajustes e para preparar a entrega.",
  },
  {
    q: "Preciso de instalar alguma aplicação?",
    a: "Não. A Retrô abre diretamente no navegador do telemóvel, pelo link ou pelo código QR.",
  },
  {
    q: "E se estivermos juntos há pouco tempo?",
    a: "Funciona da mesma forma. A Retrô pode contar os vossos primeiros meses, e isso costuma emocionar ainda mais.",
  },
  {
    q: "As minhas fotografias ficam públicas?",
    a: "Não. Só quem tiver o link consegue ver a Retrô.",
  },
  {
    q: "Posso oferecer a alguém que vive longe?",
    a: "Podes. Envias o link por WhatsApp ou escolhes o dia em que a Retrô vai abrir.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "MB WAY ou cartão de crédito/débito, num pagamento seguro.",
  },
];

function Faq() {
  return (
    <section
      className="ra-sec"
      style={{ paddingTop: 0 }}
      id="duvidas"
      aria-labelledby="faq-t"
    >
      <div className="ra-wrap ra-faq">
        <div className="ra-faq__head" data-reveal>
          <h2 id="faq-t" className="ra-h2 ra-rise">
            Perguntas frequentes
          </h2>
          <p className="ra-lead ra-rise" style={{ "--i": 1 } as CSSProperties}>
            Ficaste com alguma dúvida? As mais comuns estão aqui.
          </p>
        </div>
        <div className="ra-faq__list" data-reveal>
          {FAQ.map((f, k) => (
            <details
              key={f.q}
              className="ra-rise"
              style={{ "--i": k } as CSSProperties}
              open={k === 0}
            >
              <summary>
                {f.q}
                <span className="ra-faq__plus" aria-hidden="true">
                  <Plus size={20} strokeWidth={2.6} />
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- cta final ----------------------------- */

function Shape({ style }: { style: CSSProperties }) {
  return (
    <div className="ra-shape" style={style} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <g fill="currentColor">
          <circle cx="50" cy="26" r="24" />
          <circle cx="74" cy="50" r="24" />
          <circle cx="50" cy="74" r="24" />
          <circle cx="26" cy="50" r="24" />
        </g>
        <circle cx="50" cy="76" r="2.6" fill="#F7A1B5" />
      </svg>
    </div>
  );
}

function Letters({
  text,
  start,
  em,
}: {
  text: string;
  start: number;
  em?: boolean;
}) {
  const chars = [...text].map((c, k) => (
    <span
      key={k}
      className="ra-ch"
      aria-hidden="true"
      style={{ "--c": start + k } as CSSProperties}
    >
      {c}
    </span>
  ));
  return em ? <em>{chars}</em> : <span className="ra-wordgroup">{chars}</span>;
}

function CtaFinal() {
  return (
    <section
      className="ra-sec"
      id="fim"
      style={{ paddingBottom: 0 }}
      aria-labelledby="fim-t"
    >
      <div className="ra-wrap">
        <div className="ra-final" data-reveal>
          <h2 id="fim-t" className="ra-h2 ra-rise">
            Este ano merece ser <span className="ra-mark">lembrado</span>
          </h2>
          <p className="ra-lead ra-rise" style={{ "--i": 1 } as CSSProperties}>
            Daqui a uns anos, ninguém se vai lembrar do perfume que recebeu em
            2026. Mas o teu amor vai lembrar-se do dia em que abriu a vossa
            Retrô e viu o ano inteiro passar no ecrã.
          </p>
          <a
            href="#planos"
            className="ra-giant ra-rise"
            style={{ "--i": 2 } as CSSProperties}
          >
            <i aria-hidden="true" />
            QUERO OFERECER ESTA PRENDA
            <i aria-hidden="true" />
          </a>
          <p className="ra-note ra-rise" style={{ "--i": 3 } as CSSProperties}>
            Só 19 € · 14 dias de garantia
          </p>
        </div>
        <footer className="ra-foot" data-reveal>
          <p className="ra-foot__name" aria-label="Retrô a Dois">
            <Letters text="Retrô" start={0} /> <Letters text="a" start={5} em />{" "}
            <Letters text="Dois" start={6} />
          </p>
          <div className="ra-foot__meta">
            <p>
              <a href="#como-funciona">Como funciona</a>
              <a href="#planos">Preço</a>
              <a href="#duvidas">Dúvidas</a>
              <a href="./privacidade/">Privacidade</a>
            </p>
            <p style={{ marginTop: 10 }}>
              © 2026 Retrô a Dois · MB WAY ou cartão
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
