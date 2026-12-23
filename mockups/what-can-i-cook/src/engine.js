// Stand-in for the app's server and browser storage, in memory: nothing here
// talks to the network or outlives the page.
import RECIPES from "./recipes.js";

const store = new Map(Object.entries({
  ingredients: JSON.stringify(["chicken", "rice", "tomatoes", "eggs", "spinach", "cheddar", "soy sauce"]),
  alwaysHave: JSON.stringify(["garlic", "onion"]),
  theme: "light",
}));
window.demoStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => { store.set(k, String(v)); } };

// The app's own rules (hasIngredient and STAPLES in App.tsx).
const STAPLES = ["salt", "pepper", "oil", "olive oil", "butter", "water", "flour", "sugar"];
const has = (have, i) => have.some((h) => h === i || (h.length > 2 && (i.includes(h) || h.includes(i))));

// Six recipes, like the app's prompt. Up to five fit the filters: two use the
// newest ingredient, one needs something bought, meals are mixed. The rest are
// near misses, so moving a slider brings more in.
export function pick({ ingredients, alwaysHave, maxTime, maxMissing, meal }) {
  const own = [...ingredients, ...alwaysHave].map((s) => s.toLowerCase().trim());
  const have = [...own, ...STAPLES];
  const all = RECIPES.map((recipe) => {
    const missing = recipe.ingredients.filter((i) => !has(have, i)).length;
    const over = Math.max(0, recipe.time - maxTime) / 15 + Math.max(0, missing - maxMissing) + (meal !== "all" && recipe.meal !== meal ? 3 : 0);
    return { recipe, missing, over, uses: recipe.ingredients.length - missing };
  }).filter((x) => x.recipe.ingredients.some((i) => has(own, i)));
  all.sort((a, b) => a.missing - b.missing || b.uses - a.uses || a.recipe.time - b.recipe.time);
  const seen = {};
  const fits = all.filter((x) => !x.over)
    .map((x) => ({ ...x, turn: (seen[x.recipe.meal] = (seen[x.recipe.meal] || 0) + 1) }))
    .sort((a, b) => a.turn - b.turn);
  const newest = ingredients.at(-1)?.toLowerCase().trim();
  const best = new Set([
    ...fits.filter((x) => newest && x.recipe.ingredients.some((i) => has([newest], i))).slice(0, 2),
    ...fits.filter((x) => x.missing).slice(0, 1),
    ...fits,
  ].slice(0, 8));
  const five = [...best].slice(0, 5);
  const near = all.filter((x) => x.over).sort((a, b) => a.over - b.over).slice(0, 6 - five.length);
  return [...five, ...near].map((x) => x.recipe);
}

// Same stream as the server: JSON lines cut into small pieces, as SSE.
function cook(body, signal) {
  const text = pick(body).map((r) => JSON.stringify(r) + "\n").join("");
  const enc = new TextEncoder();
  let timer;
  return new Response(new ReadableStream({
    start(out) {
      let at = 0;
      const send = () => {
        if (at >= text.length) { out.enqueue(enc.encode("data: [DONE]\n\n")); out.close(); return; }
        out.enqueue(enc.encode(`data: ${JSON.stringify({ text: text.slice(at, (at += 48)) })}\n\n`));
        timer = setTimeout(send, 45);
      };
      timer = setTimeout(send, 900);
      signal?.addEventListener("abort", () => { clearTimeout(timer); out.error(new DOMException("Stopped", "AbortError")); });
    },
    cancel() { clearTimeout(timer); },
  }));
}

window.fetch = async (url, init = {}) => {
  if (url === "/auth/me") return Response.json({ email: "you@example.com" });
  if (url === "/auth/logout") return Response.json({ ok: true });
  if (url === "/api/cook") return cook(JSON.parse(init.body), init.signal);
  throw new Error("Not in this demo: " + url);
};
