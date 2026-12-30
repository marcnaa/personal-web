import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { normalizePath } from "./routes";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Unknown URLs are served the 404 page's HTML, so only hydrate when it matches this path.
if (root.dataset.prerendered === normalizePath(window.location.pathname)) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
