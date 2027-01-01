import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { loadBody } from "./posts";
import { normalizePath, parsePath } from "./routes";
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
  // The text of a post comes apart, and has to be there to match what the page already shows.
  const { post } = parsePath(window.location.pathname);
  if (post) {
    await loadBody(post);
  }
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
