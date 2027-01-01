import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "lenis/dist/lenis.css";
import "./styles/tailwind.css";
import "./styles/global.css";
import "./styles/upgrade.css";
import "./styles/mobile.css";
import "./styles/refine.css";
import "./styles/motion.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
