// Rebuilds dashboard.js, cs-notification.js and dashboard.css from a checkout
// of the private churn-spotter repo:
//   npm i --prefix /tmp/x esbuild react@18.2 react-dom@18.2
//   node build.mjs <churn-spotter checkout> <folder with node_modules>
import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.dirname(here);
const [cs, mods] = process.argv.slice(2).map((p) => path.resolve(p));
const { build } = createRequire(mods + "/x.js")("esbuild");

const stub = path.join(here, "router-stub.js");
const nodePaths = [path.join(mods, "node_modules")];
await build({
  entryPoints: [path.join(here, "main.jsx")], outfile: path.join(out, "dashboard.js"),
  bundle: true, minify: true, format: "iife", target: "es2020", jsx: "automatic", nodePaths,
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [{ name: "demo", setup(b) {
    b.onResolve({ filter: /^cs\// }, (a) => ({ path: path.join(cs, a.path.slice(3)) }));
    b.onResolve({ filter: /^(react-router|@shopify\/app-bridge-react)$/ }, () => ({ path: stub }));
    // Server modules are only used by loader/action, which nothing here imports.
    b.onResolve({ filter: /(shopify|redis)\.server$|\?url$/ }, (a) => ({ path: a.path, namespace: "empty", sideEffects: false }));
    b.onLoad({ filter: /.*/, namespace: "empty" }, () => ({ contents: "export default {}; export const authenticate = {};" }));
    // Keep only the screens: drop loader/action so no server code is published.
    b.onLoad({ filter: /routes\/app\.(_index|onboarding)\.tsx$/ }, async (a) => {
      const src = await readFile(a.path, "utf8");
      const cut = src.replace(/^export const (action|loader) = async[\s\S]*?^};$/gm, "const $1 = null;");
      return { contents: cut, loader: "tsx" };
    });
  } }],
});

// The storefront widget, unchanged except: requests go to the page itself, and
// it asks "should I show?" every second instead of every five.
await build({
  entryPoints: [path.join(cs, "shared/notification-widget/storefront.js")], outfile: path.join(out, "cs-notification.js"),
  bundle: true, minify: true, format: "iife", target: "es2019",
  plugins: [{ name: "demo", setup(b) {
    b.onLoad({ filter: /storefront\.js$/ }, async (a) => {
      let s = await readFile(a.path, "utf8");
      for (const [from, to] of [
        ['const APP_URL = "https://churn-spotter-production.up.railway.app"', 'const APP_URL = ""'],
        ["const POLL_INTERVAL = 5000", "const POLL_INTERVAL = 1000"],
      ]) { if (!s.includes(from)) throw new Error("widget changed: " + from); s = s.replace(from, to); }
      return { contents: s, loader: "js" };
    });
  } }],
});

const ds = path.join(cs, "app/styles/churnspotter-ds");
const css = await Promise.all(["fonts", "colors", "typography", "spacing", "radius", "elevation", "motion", "base"].map((f) => readFile(`${ds}/${f}.css`, "utf8")));
await writeFile(path.join(out, "dashboard.css"), css.join("\n"));
