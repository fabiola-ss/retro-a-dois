import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../../montagem/montagem.css";
import { FormularioPT } from "../../montagem/FormularioPT";
import { AvisoCookies } from "../Cookies";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FormularioPT />
    <AvisoCookies privacidade="../privacidade/" />
  </StrictMode>,
);
