// Stand-in for ChurnSpotter's server (Redis + API routes), in memory.
// Scoring is the app's own calcRisk(); this only stores state and answers the
// storefront widget's requests. Nothing here talks to the network.
import { calcRisk, parseRiskConfig } from "cs/app/lib/churnRisk.server.ts";

const TEXT = "We noticed you might need help — can we assist?";
const TEXT_HIGH = "You left items behind — we'd love to help you complete your order!";

// alert_config:{shop}. App defaults, except HIGH sends a scratch card.
const config = {
  enabled: "1", text: TEXT, textHigh: TEXT_HIGH, nudgeType: "text", nudgeTypeHigh: "scratch",
  scratchDiscountPercent: "10", scratchDiscountPercentHigh: "20",
  riskMediumViews: "3", riskMediumDwellSeconds: "30", riskHighDwellMinutes: "0",
  brandEnabled: "0", brandBg: "#1c1c1e", brandText: "#e5e5ea", brandAccent: "#e5b35b", brandRadius: "14",
};

// Sample visitors, so the dashboard isn't empty: [product views, seconds on a
// product page, minutes holding a cart]. Scored live, so editing a threshold
// in the dashboard moves them too.
const OTHERS = [[0], [0], [0], [1], [1], [2], [1, 8], [1, 14], [2, 21], [3], [5], [1, 45], [2, 0, 1], [1, 0, 6]];
const HOURLY = [1, 0, 0, 0, 0, 1, 1, 2, 2, 3, 2, 4, 3, 2, 3, 2, 1, 3, 4, 2, 3, 2, 1, 2]; // sample

let you = null;
let paused = false;
let pausedAt = 0;
let canNudge = true;
let yourNudges = 0;
let snapshot = null;
let snapshotKey = "";
const listeners = new Set();

function otherHash([views, dwell, cart], now) {
  const h = { "pv:/products/sample": String(views), current_path: "/" };
  if (dwell) { h.current_path = "/products/sample"; h.path_entered_at = String(now - dwell * 1000); }
  if (cart) { h.has_cart_items = "1"; h.cart_first_seen = String(now - cart * 60000); }
  return h;
}

function why(risk) {
  if (!you) return "";
  if (you.nudge_shown) return "Nudge shown. Each visitor gets one.";
  if (risk === "HIGH") return config.enabled === "1" ? "Items in the cart. Nudge on its way." : "Items in the cart.";
  const rc = parseRiskConfig(config);
  const views = Math.max(0, ...Object.keys(you).filter((k) => k.startsWith("pv:")).map((k) => Number(you[k])));
  if (risk === "MEDIUM") {
    if (you.has_cart_items) return "Items in the cart, still inside your delay.";
    return views >= rc.mediumViewThreshold ? `Viewed one product ${views} times.` : "Stayed on a product page without acting.";
  }
  if (you.current_path?.includes("/products/")) {
    const s = Math.floor((Date.now() - Number(you.path_entered_at)) / 1000);
    return `On a product page for ${s}s of ${rc.mediumDwellSeconds}s.`;
  }
  return "Just browsing. Open a product or fill the cart.";
}

function build() {
  const now = Date.now();
  const rc = parseRiskConfig(config);
  const risk = { HIGH: 0, MEDIUM: 0, LOW: 0 };
  OTHERS.forEach((o) => risk[calcRisk(otherHash(o, now), rc)]++);
  const yourRisk = you ? calcRisk(you, rc) : "LOW";
  if (you) risk[yourRisk]++;
  const nudgesPerHour = HOURLY.slice();
  nudgesPerHour[23] += yourNudges;
  const brand = {
    brandEnabled: config.brandEnabled === "1", brandBg: config.brandBg, brandText: config.brandText,
    brandAccent: config.brandAccent, brandRadius: Number(config.brandRadius),
  };
  return {
    // app._index.tsx loader shape
    activeUsers: OTHERS.length + (you ? 1 : 0), risk, nudgesPerHour, ...brand,
    alertEnabled: config.enabled !== "0", alertText: config.text, alertTextHigh: config.textHigh,
    alertNudgeType: config.nudgeType, alertScratchPercent: Number(config.scratchDiscountPercent),
    alertNudgeTypeHigh: config.nudgeTypeHigh, alertScratchPercentHigh: Number(config.scratchDiscountPercentHigh),
    riskMediumViews: rc.mediumViewThreshold, riskMediumDwellSeconds: rc.mediumDwellSeconds, riskHighDwellMinutes: rc.highCartDwellMinutes,
    // app.onboarding.tsx loader shape
    armed: config.enabled !== "0", nudgeTypeHigh: config.nudgeTypeHigh, textHigh: config.textHigh,
    scratchPercentHigh: Number(config.scratchDiscountPercentHigh),
    // demo bar
    yourRisk, yourWhy: why(yourRisk),
  };
}

export function refresh() {
  if (paused && snapshot) return;
  const next = build();
  const key = JSON.stringify(next);
  if (key === snapshotKey) return;
  snapshot = next; snapshotKey = key;
  listeners.forEach((f) => f());
}
export const getSnapshot = () => snapshot;
export function subscribe(f) { listeners.add(f); return () => listeners.delete(f); }

const int = (v, fallback, min, max) => {
  const n = Math.round(Number(v));
  return String(!Number.isFinite(n) || n < min ? fallback : Math.min(max, n));
};
const LIMITS = {
  scratchDiscountPercent: [10, 1, 100], scratchDiscountPercentHigh: [20, 1, 100], riskMediumViews: [3, 1, 50],
  riskMediumDwellSeconds: [30, 5, 600], riskHighDwellMinutes: [0, 0, 180], brandRadius: [14, 0, 28],
};
export function save(form) {
  const f = { ...form };
  if ("armed" in f) { f.enabled = f.armed; delete f.armed; }
  for (const k in f) {
    if (!(k in config)) continue;
    if (LIMITS[k]) config[k] = int(f[k], ...LIMITS[k]);
    else if (/^brand(Bg|Text|Accent)$/.test(k)) { if (/^#[0-9a-f]{6}$/i.test(f[k])) config[k] = f[k].toLowerCase(); }
    else config[k] = String(f[k]).slice(0, 100);
  }
  refresh();
}

export function newVisitor() { you = null; seen(); refresh(); }
function seen() {
  const now = String(Date.now());
  you = you || { first_seen: now, current_path: "/" };
  you.last_seen = now;
}
export function setPaused(p) {
  if (p === paused) return;
  paused = p;
  if (p) { pausedAt = Date.now(); return; }
  // Time spent with the card closed doesn't count as time on the page.
  const gap = Date.now() - pausedAt;
  if (you) ["path_entered_at", "cart_first_seen", "first_seen"].forEach((k) => { if (you[k]) you[k] = String(Number(you[k]) + gap); });
  seen(); refresh();
}
export function setCanNudge(v) { canNudge = v; }

function code(percent) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return `SAVE${percent}-` + Array.from({ length: 6 }, () => abc[Math.floor(Math.random() * abc.length)]).join("");
}

// The widget's requests: /api/ping, /api/visitor-alert, /api/brand-config.
export function handle(url, body) {
  if (url.startsWith("/api/brand-config")) {
    if (config.brandEnabled !== "1") return { enabled: false };
    return { enabled: true, bg: config.brandBg, text: config.brandText, accent: config.brandAccent, radius: Number(config.brandRadius) };
  }
  if (url.startsWith("/api/ping")) {
    if (paused) return {};
    seen();
    const { event, path } = body;
    if (path) you.current_path = path;
    if (event === "product_viewed") {
      you[`pv:${path}`] = String(Number(you[`pv:${path}`] || 0) + 1);
      you.path_entered_at = String(Date.now());
    } else if (event === "has_cart_items") {
      you.has_cart_items = "1";
      you.cart_first_seen = you.cart_first_seen || String(Date.now());
    } else if (event === "nudge_shown" && !you.nudge_shown) { you.nudge_shown = "1"; yourNudges++; }
    refresh();
    return {};
  }
  const no = { show: false };
  if (paused || !canNudge || !you || config.enabled === "0") return no;
  const risk = calcRisk(you, parseRiskConfig(config));
  if (risk === "LOW" || Date.now() - Number(you.first_seen) < 3000) return no;
  const high = risk === "HIGH";
  const nudgeType = high ? config.nudgeTypeHigh : config.nudgeType;
  const field = high ? "discount_code_high" : "discount_code_medium";
  if (nudgeType === "scratch") you[field] = you[field] || code(high ? config.scratchDiscountPercentHigh : config.scratchDiscountPercent);
  return { show: true, risk, message: high ? config.textHigh : config.text, nudgeType, scratchCode: nudgeType === "scratch" ? you[field] : "" };
}
setInterval(refresh, 500);
refresh();
