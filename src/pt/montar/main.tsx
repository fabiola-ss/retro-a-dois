import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../../montagem/montagem.css";
import { FormularioPT } from "../../montagem/FormularioPT";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FormularioPT />
  </StrictMode>,
);
