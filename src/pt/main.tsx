import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../retro.css";
import { AvisoCookies } from "./Cookies";
import { RetroADoisPT } from "./PaginaPT";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RetroADoisPT />
    <AvisoCookies privacidade="./privacidade/" />
  </StrictMode>,
);
