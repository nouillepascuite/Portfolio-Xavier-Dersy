// Rebuilds app.js, app.css and the fonts from a checkout of the what-can-i-cook repo:
//   npm i --prefix /tmp/x esbuild react@19.2 react-dom@19.2
//   node build.mjs <what-can-i-cook checkout> <folder with node_modules>
import { createRequire } from "node:module";
import { cp, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.dirname(here);
const [repo, mods] = process.argv.slice(2).map((p) => path.resolve(p));
const { build } = createRequire(mods + "/x.js")("esbuild");

await build({
  entryPoints: { app: path.join(here, "main.jsx") }, outdir: out,
  bundle: true, minify: true, format: "iife", target: "es2022", jsx: "automatic",
  nodePaths: [path.join(mods, "node_modules")],
  loader: { ".woff2": "file" }, assetNames: "fonts/[name]",
  // Sample data in memory, never the visitor's own localStorage.
  define: { "process.env.NODE_ENV": '"production"', localStorage: "window.demoStorage" },
  plugins: [{ name: "demo", setup(b) {
    b.onResolve({ filter: /^wcic\// }, (a) => ({ path: path.join(repo, a.path.slice(5)) }));
    b.onLoad({ filter: /src\/App\.tsx$/ }, async (a) => {
      const src = await readFile(a.path, "utf8");
      // The page loads hidden behind the portfolio, so it mustn't take the focus.
      if (!src.includes("{addInput(true)}")) throw new Error("App.tsx changed: autofocus");
      return { contents: src.replace("{addInput(true)}", "{addInput(false)}"), loader: "tsx" };
    });
  } }],
});
await cp(path.join(repo, "src/design-system/licenses"), path.join(out, "licenses"), { recursive: true });
