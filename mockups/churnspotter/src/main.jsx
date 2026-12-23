import { createRoot } from "react-dom/client";
import Dashboard from "cs/app/routes/app._index.tsx";
import Onboarding from "cs/app/routes/app.onboarding.tsx";
import { RiskBadge } from "cs/app/components/dashboard/RiskBadge.tsx";
import { onView, useLoaderData, useView } from "./router-stub.js";
import * as engine from "./engine.js";

const store = document.getElementById("store");
const embedded = window.parent !== window;
window.CS = { handle: engine.handle };

function App() { return useView() === "/app" ? <Dashboard /> : <Onboarding />; }
function You() {
  const { yourRisk, yourWhy } = useLoaderData();
  return <><RiskBadge level={yourRisk} size="sm" /><span className="why">{yourWhy}</span></>;
}
createRoot(document.getElementById("dash")).render(<App />);
createRoot(document.getElementById("you")).render(<You />);

function clearWidget() { ["cs_sid_th", "cs_shown"].forEach((k) => sessionStorage.removeItem(k)); }
function loadStore() {
  clearWidget();
  // replace(), so visitors' Back button isn't filled with store reloads
  store.contentWindow.location.replace(new URL("store.html", document.baseURI).href);
}
const storeReady = new Promise((r) => store.addEventListener("load", () => {
  if (store.contentWindow.location.href !== "about:blank") r();
}));
window.embedReady = Promise.all([storeReady, document.fonts.ready]);
loadStore();

document.getElementById("again").addEventListener("click", () => { engine.newVisitor(); loadStore(); tab("store"); });

// Phones show one side at a time.
const tabs = [...document.querySelectorAll("[data-tab]")];
const narrow = matchMedia("(max-width: 699px)");
function tab(name) {
  document.body.dataset.side = name;
  tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.tab === name)));
  engine.setCanNudge(!narrow.matches || name === "store");
}
tabs.forEach((t) => t.addEventListener("click", () => tab(t.dataset.tab)));
narrow.addEventListener("change", () => tab(document.body.dataset.side));
tab("store");

// Scroll the panel only; a real #hash would also move the portfolio page.
document.getElementById("dash").addEventListener("click", (e) => {
  // Each onboarding step starts at its top.
  if (onboarding && /^(Next|Back|Skip setup)$/.test(e.target.closest("button")?.textContent)) e.currentTarget.scrollTop = 0;
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  const box = document.getElementById("dash");
  const to = document.querySelector(a.getAttribute("href"));
  box.scrollBy({ top: to.getBoundingClientRect().top - box.getBoundingClientRect().top - 16, behavior: "smooth" });
});

// Shopper time only runs while the card is open and the store is on screen.
let shown = !embedded, onboarding = true;
const pause = () => engine.setPaused(!shown || onboarding);
pause();
// The onboarding fills the frame; finishing it shows the store and dashboard.
onView((v) => {
  onboarding = v !== "/app";
  document.body.dataset.view = onboarding ? "onboarding" : "demo";
  document.getElementById("dash").scrollTop = 0;
  if (!onboarding) tab("store");
  pause();
});
window.addEventListener("message", (e) => {
  if (e.origin === location.origin && e.source === window.parent && e.data && "portfolioShown" in e.data) { shown = !!e.data.portfolioShown; pause(); }
});
