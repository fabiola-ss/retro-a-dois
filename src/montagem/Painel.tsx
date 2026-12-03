/* Painel da Retrô a Dois: ver os pedidos, revisar, aprovar e enviar. */

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Eye,
  LogOut,
  Gift,
  QrCode,
  RefreshCw,
  Send,
} from "lucide-react";
import QRCode from "qrcode";

import {
  entrar,
  listarPedidos,
  logada,
  modoTeste,
  mudarStatus,
  sair,
  salvarDados,
  type Pedido,
  type Status,
} from "./backend";
import { SITE } from "./config";
import { LINGUAGENS, type Linguagem } from "../exemplo/linguagem";
import { TEMAS, type Tema } from "../exemplo/temas";

type Bonus = { trilha?: boolean; tema?: boolean; convite?: boolean };

const NOME_PLANO: Record<string, string> = {
  basica: "Básica",
  completa: "Completa",
  inesquecivel: "Inesquecível",
};
const NOME_STATUS: Record<Status, string> = {
  novo: "Novo",
  pronto: "Aprovado",
  enviado: "Enviado",
};

const linkDa = (p: Pedido) => `${SITE}/r/?id=${p.slug}`;
/* no modo de teste os pedidos só existem neste navegador, então o link é local */
const linkLocal = (p: Pedido) => (modoTeste ? `../r/?id=${p.slug}` : linkDa(p));

const dePortugal = (p: Pedido) =>
  (p.dados as { pais?: string } | null)?.pais === "pt";

function whatsapp(p: Pedido) {
  const d = p.dados as { para?: string; bonus?: Bonus };
  if (dePortugal(p)) {
    const msg =
      `Olá, ${p.cliente_nome}! A vossa Retrô está pronta ❤\n\n` +
      `Aqui está o link para entregares a ${d.para ?? "o teu amor"}:\n${linkDa(p)}\n\n` +
      `Dica: abre no telemóvel, com o som ligado. Se quiseres algum ajuste, é só responder a esta mensagem.`;
    const num = p.cliente_whatsapp.replace(/\D/g, "");
    return `https://wa.me/${num.length === 9 ? `351${num}` : num}?text=${encodeURIComponent(msg)}`;
  }
  const b = d.bonus ?? {};
  const mimos = [
    b.trilha && "a trilha sonora",
    b.tema && "um tema de cores especial",
    b.convite && "um convite com QR code para imprimir",
  ].filter(Boolean) as string[];
  const presente = mimos.length
    ? `E preparamos um presentinho a mais para vocês: ${mimos.length > 1 ? `${mimos.slice(0, -1).join(", ")} e ${mimos[mimos.length - 1]}` : mimos[0]}, de cortesia 💛\n\n`
    : "";
  const msg =
    `Oi, ${p.cliente_nome}! A Retrô de vocês ficou pronta ❤\n\n` +
    `Aqui está o link para entregar para ${d.para ?? "o seu amor"}:\n${linkDa(p)}\n\n` +
    presente +
    `Dica: abra no celular, com o som ligado. Se quiser algum ajuste, é só responder aqui.`;
  const numero = p.cliente_whatsapp.replace(/\D/g, "");
  const comDdi = numero.length <= 11 ? `55${numero}` : numero;
  return `https://wa.me/${comDdi}?text=${encodeURIComponent(msg)}`;
}

async function baixarConvite(p: Pedido) {
  const d = p.dados as { de: string; para: string };
  const W = 1200;
  const H = 1700;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  await document.fonts?.ready;
  ctx.fillStyle = "#FBF6EF";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#D7263D";
  ctx.fillRect(0, 0, W, 420);
  ctx.textAlign = "center";
  ctx.fillStyle = "#FFD23F";
  ctx.font = "600 44px Outfit, sans-serif";
  ctx.fillText("Uma Retrô a Dois", W / 2, 150);
  ctx.fillStyle = "#FBF6EF";
  ctx.font = "700 110px Outfit, sans-serif";
  ctx.fillText(`Para ${d.para}`, W / 2, 290);
  ctx.font = "500 46px Outfit, sans-serif";
  ctx.fillText(`com amor, ${d.de}`, W / 2, 365);
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, linkDa(p), {
    width: 640,
    margin: 1,
    color: { dark: "#1C1416", light: "#FFFFFF" },
  });
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(W / 2 - 360, 520, 720, 720);
  ctx.drawImage(qr, W / 2 - 320, 560);
  ctx.fillStyle = "#1C1416";
  ctx.font = "600 52px Outfit, sans-serif";
  ctx.fillText("Aponte a câmera do celular", W / 2, 1370);
  ctx.font = "400 40px Outfit, sans-serif";
  ctx.fillStyle = "#4D3F3B";
  ctx.fillText("e abra com o som ligado", W / 2, 1430);
  ctx.fillStyle = "#D7263D";
  ctx.font = "600 38px Outfit, sans-serif";
  ctx.fillText("Retrô a Dois", W / 2, 1600);
  const a = document.createElement("a");
  a.href = c.toDataURL("image/png");
  a.download = `convite-${p.slug}.png`;
  a.click();
}

function Login({ onEntrou }: { onEntrou: () => void }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  return (
    <form
      className="mf-login"
      onSubmit={async (e) => {
        e.preventDefault();
        try {
          await entrar(email, senha);
          onEntrou();
        } catch {
          setErro("E-mail ou senha incorretos.");
        }
      }}
    >
      <h1>Painel da Retrô a Dois</h1>
      <label className="mf-campo">
        <span className="mf-rotulo">E-mail</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
        />
      </label>
      <label className="mf-campo">
        <span className="mf-rotulo">Senha</span>
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          autoComplete="current-password"
        />
      </label>
      {erro && <p className="mf-erro">{erro}</p>}
      <button className="mf-btn" type="submit">
        Entrar
      </button>
    </form>
  );
}

export function Painel() {
  const [entrou, setEntrou] = useState<boolean | null>(null);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [filtro, setFiltro] = useState<Status | "todos">("todos");
  const [aviso, setAviso] = useState("");

  const carregar = async () => {
    try {
      setPedidos(await listarPedidos());
    } catch {
      setAviso("Não foi possível carregar os pedidos.");
    }
  };

  useEffect(() => {
    logada().then(setEntrou);
  }, []);
  useEffect(() => {
    if (entrou) void carregar();
  }, [entrou]);

  const status = async (p: Pedido, s: Status) => {
    await mudarStatus(p.slug, s);
    await carregar();
  };

  /* mimos fora do plano: trilha sonora, tema de cores e convite com QR */
  const presente = async (
    p: Pedido,
    mudar: { bonus?: Bonus; tema?: Tema; linguagem?: Linguagem },
  ) => {
    const d = p.dados as { bonus?: Bonus; tema?: Tema };
    const dados = {
      ...d,
      bonus: { ...(d.bonus ?? {}), ...(mudar.bonus ?? {}) },
      ...(mudar.tema ? { tema: mudar.tema } : {}),
      ...(mudar.linguagem ? { linguagem: mudar.linguagem } : {}),
    };
    try {
      await salvarDados(p.slug, dados);
      setAviso(
        mudar.linguagem
          ? "Linguagem salva. Abra em Revisar para conferir."
          : "Presente salvo. Abra em Revisar para conferir.",
      );
      await carregar();
    } catch {
      setAviso("Não foi possível salvar o presente.");
    }
  };

  if (entrou === null) return null;
  if (!entrou)
    return (
      <div className="mf">
        <Login onEntrou={() => setEntrou(true)} />
      </div>
    );

  const lista = pedidos.filter(
    (p) => filtro === "todos" || p.status === filtro,
  );
  const conta = (s: Status) => pedidos.filter((p) => p.status === s).length;

  return (
    <div className="mf mf--painel">
      <header className="mf-topo">
        <span className="mf-logo">Painel · Retrô a Dois</span>
        <div className="mf-topo__acoes">
          <button
            type="button"
            className="mf-btn mf-btn--leve"
            onClick={carregar}
            aria-label="Atualizar"
          >
            <RefreshCw size={16} />
          </button>
          {!modoTeste && (
            <button
              type="button"
              className="mf-btn mf-btn--leve"
              onClick={() => sair().then(() => setEntrou(false))}
            >
              <LogOut size={16} /> Sair
            </button>
          )}
        </div>
      </header>
      {modoTeste && (
        <p className="mf-teste">
          Modo de teste: mostrando os pedidos feitos neste navegador.
        </p>
      )}

      <div className="mf-filtros">
        {(["todos", "novo", "pronto", "enviado"] as const).map((s) => (
          <button
            key={s}
            type="button"
            className={filtro === s ? "on" : ""}
            onClick={() => setFiltro(s)}
          >
            {s === "todos"
              ? `Todos (${pedidos.length})`
              : `${NOME_STATUS[s]} (${conta(s)})`}
          </button>
        ))}
      </div>

      {aviso && <p className="mf-erro">{aviso}</p>}
      {!lista.length && <p className="mf-vazio">Nenhum pedido aqui ainda.</p>}

      <ul className="mf-pedidos">
        {lista.map((p) => {
          const d = p.dados as {
            de: string;
            para: string;
            fotoFavorita?: string;
          };
          const extras =
            (p.dados as { extras?: { pet?: boolean; pedido?: boolean } })
              .extras ?? {};
          const bonus = (p.dados as { bonus?: Bonus }).bonus ?? {};
          const temaAtual = (p.dados as { tema?: Tema }).tema ?? "classico";
          const basica = p.plano === "basica";
          return (
            <li key={p.slug} className="mf-pedido">
              <div className="mf-pedido__topo">
                <b>
                  {d.de} &amp; {d.para}
                </b>
                <span className={`mf-status ${p.status}`}>
                  {NOME_STATUS[p.status]}
                </span>
              </div>
              <p className="mf-pedido__email">
                {p.cliente_email || "sem e-mail"}
              </p>
              <p className="mf-pedido__info">
                {dePortugal(p) && "🇵🇹 Portugal · "}
                Plano {NOME_PLANO[p.plano] ?? p.plano} ·{" "}
                {new Date(p.criado_em).toLocaleString("pt-BR")} ·{" "}
                {p.cliente_whatsapp}
              </p>
              {(extras.pet || extras.pedido) && (
                <p className="mf-pedido__extras">
                  {extras.pet && <span>Extra: Retrô do pet</span>}
                  {extras.pedido && <span>Extra: pedido especial</span>}
                </p>
              )}
              {p.status === "novo" && (
                <p className="mf-pedido__aviso">
                  {dePortugal(p)
                    ? "Antes de aprovar, confira na Hotmart se este e-mail pagou a Retrô de Portugal (19 €)."
                    : `Antes de aprovar, confira na Kiwify se este e-mail pagou o plano ${NOME_PLANO[p.plano]}.`}
                </p>
              )}
              <div className="mf-pedido__acoes">
                <a
                  className="mf-btn mf-btn--leve"
                  href={linkLocal(p)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Eye size={16} /> Revisar
                </a>
                {p.status === "novo" && (
                  <button
                    type="button"
                    className="mf-btn"
                    onClick={() => status(p, "pronto")}
                  >
                    <Check size={16} /> Aprovar
                  </button>
                )}
                {p.status !== "novo" && (
                  <a
                    className="mf-btn"
                    href={whatsapp(p)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => void status(p, "enviado")}
                  >
                    <Send size={16} /> Enviar no WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  className="mf-btn mf-btn--leve"
                  onClick={() =>
                    navigator.clipboard
                      ?.writeText(linkDa(p))
                      .then(() => setAviso("Link copiado."))
                  }
                >
                  <Copy size={16} /> Copiar link
                </button>
                {(p.plano === "inesquecivel" || bonus.convite) && (
                  <button
                    type="button"
                    className="mf-btn mf-btn--leve"
                    onClick={() => void baixarConvite(p)}
                  >
                    <QrCode size={16} /> Convite com QR
                  </button>
                )}
              </div>
              <label className="mf-linguagem">
                Linguagem
                <select
                  value={
                    (p.dados as { linguagem?: Linguagem }).linguagem ??
                    "padrao"
                  }
                  onChange={(e) =>
                    void presente(p, {
                      linguagem: e.target.value as Linguagem,
                    })
                  }
                >
                  {LINGUAGENS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nome}
                    </option>
                  ))}
                </select>
              </label>
              {p.plano !== "inesquecivel" && (
                <details
                  className="mf-presente"
                  open={!!(bonus.trilha || bonus.tema || bonus.convite)}
                >
                  <summary>
                    <Gift size={16} /> Dar um presente a mais
                  </summary>
                  {basica && (
                    <label>
                      <input
                        type="checkbox"
                        checked={!!bonus.trilha}
                        onChange={(e) =>
                          void presente(p, {
                            bonus: { trilha: e.target.checked },
                          })
                        }
                      />
                      Liberar a trilha sonora
                    </label>
                  )}
                  {basica && (
                    <label>
                      <input
                        type="checkbox"
                        checked={!!bonus.tema}
                        onChange={(e) =>
                          void presente(p, {
                            bonus: { tema: e.target.checked },
                          })
                        }
                      />
                      Liberar tema de cores
                    </label>
                  )}
                  {(!basica || bonus.tema) && (
                    <label>
                      Tema
                      <select
                        value={temaAtual}
                        onChange={(e) =>
                          void presente(p, { tema: e.target.value as Tema })
                        }
                      >
                        {TEMAS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.nome}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <label>
                    <input
                      type="checkbox"
                      checked={!!bonus.convite}
                      onChange={(e) =>
                        void presente(p, {
                          bonus: { convite: e.target.checked },
                        })
                      }
                    />
                    Liberar o convite com QR para imprimir
                  </label>
                </details>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
