/* Retrô de exemplo em português de Portugal (Inês & Tiago). */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../../exemplo/retro.css";
import { usarRetro } from "../../exemplo/dados";
import { EXEMPLO_PT } from "../../exemplo/dados-pt";
import { traduzirPagina, usarIdioma } from "../../exemplo/idioma";
import { RetroExemplo } from "../../exemplo/Retro";

usarIdioma("pt");
usarRetro(EXEMPLO_PT);
traduzirPagina();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RetroExemplo />
  </StrictMode>,
);
