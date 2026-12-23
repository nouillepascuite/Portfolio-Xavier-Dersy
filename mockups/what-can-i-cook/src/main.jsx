import "./engine.js";
import { createRoot } from "react-dom/client";
import "wcic/src/design-system/index.ts";
import "wcic/src/index.css";
import "./demo.css";
import App from "wcic/src/App.tsx";

const el = document.getElementById("root");
const root = createRoot(el);
let visit = 0;
const start = () => root.render(<App key={visit++} />);
start();

// After "Sign out", the sign-in button goes straight back in.
document.addEventListener("click", (e) => {
  if (!e.target.closest('a[href^="/auth/"]')) return;
  e.preventDefault();
  start();
});

// On phones the results are below the button, out of sight in a small frame.
document.addEventListener("click", (e) => {
  if (!e.target.closest(".mobile-layout .action-buttons .wc-btn--primary")) return;
  setTimeout(() => {
    const to = document.querySelector(".mobile-layout .results");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: scrollY + to.getBoundingClientRect().top - 8, behavior: calm ? "auto" : "smooth" });
  }, 100);
});

// The portfolio waits for this before showing the page.
window.embedReady = new Promise((done) => {
  const look = () => (el.querySelector(".app") ? document.fonts.ready.then(done) : setTimeout(look, 30));
  look();
});
