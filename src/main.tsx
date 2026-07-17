import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const rootElement = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const prerenderPath = rootElement.dataset.prerenderPath;
const canHydrate = rootElement.hasChildNodes() && prerenderPath === window.location.pathname;

if (canHydrate) hydrateRoot(rootElement, app);
else {
  // A static host may serve the home document for an unknown React Router URL.
  // Discard mismatched SSR markup instead of producing a hydration error.
  rootElement.replaceChildren();
  createRoot(rootElement).render(app);
}
