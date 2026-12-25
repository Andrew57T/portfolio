// Builds public/robot-sim/index.html from the robot simulator's replay page.
//
//   node scripts/sync-robot-sim.mjs [path/to/simulation/web] [--street="Straight street"]
//
// Source: the simulator's web/index.html and web/traces.json (regenerate those with
// `python3 simulation/export_traces.py` first). The embed keeps only the replay section,
// drops external fonts, inlines the traces, matches the portfolio's colours, and reports
// its height to the parent page. The portfolio shows ONE run with no street picker: the
// Figure 1 sample map from the project handout unless --street= names another.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const streetArg = args.find((a) => a.startsWith("--street="));
const wanted = streetArg ? streetArg.slice("--street=".length) : "Figure 1";
const webDir = resolve(
  args.find((a) => !a.startsWith("--")) ?? join(here, "../../211 final project code - v26/simulation/web"),
);
const outDir = join(here, "../public/robot-sim");

const html = readFileSync(join(webDir, "index.html"), "utf8");
const data = JSON.parse(readFileSync(join(webDir, "traces.json"), "utf8"));

const names = data.scenarios.map((s) => s.name);
const pick = data.scenarios.find((s) => s.name.startsWith(wanted));
if (!pick) throw new Error(`No test street starting with "${wanted}". Streets: ${names.join("; ")}`);
data.scenarios = [pick];

function between(src, start, end, from = 0) {
  const i = src.indexOf(start, from);
  if (i < 0) throw new Error(`Not found: ${start}`);
  const j = src.indexOf(end, i + start.length);
  if (j < 0) throw new Error(`Not found after ${start}: ${end}`);
  return src.slice(i, j + end.length);
}

const style = between(html, "<style>", "</style>");
const sim = between(html, '<section class="sim"', '<div class="ref">').replace(/<div class="ref">$/, "").trim();
const simNoSource = sim.replace(/\s*<p class="source">[\s\S]*?<\/p>/, "");
const script = between(html, "<script>", "</script>", html.indexOf("</section>"));

// Portfolio palette and fonts (see src/app/globals.css).
const overrides = `<style>
:root {
  --bg: #fbfaf7; --surface: #ffffff; --ink: #16191d; --muted: #5b6470; --line: #e3e1db;
  --accent: #1f5fd6; --accent-soft: #e6eefc;
  --font-display: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-body: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
  --bg: #101215; --surface: #171a1f; --ink: #e8eaed; --muted: #9aa3ae; --line: #2a2f37;
  --accent: #7aa7ff; --accent-soft: #1a2640;
} }
html, body { background: transparent; padding: 0; }
/* One run only: no street picker. */
.controls label[for="scenario"], #scenario { display: none; }
body { margin: 0; }
.sim { margin: 0; }
</style>`;

const json = JSON.stringify(data).replace(/</g, "\\u003c");
const heightReporter = `<script>
(() => {
  // Measure the replay card itself: the page's scroll height never drops below the frame's height.
  const card = document.querySelector(".sim");
  const send = () => parent.postMessage({ type: "robot-sim:height", height: Math.ceil(card.getBoundingClientRect().height) + 2 }, "*");
  new ResizeObserver(send).observe(card);
  addEventListener("load", send);
  // The parent page may start listening after the first report: it asks again.
  addEventListener("message", (e) => { if (e.source === parent && e.data && e.data.type === "robot-sim:measure") send(); });
})();
</script>`;

const out = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Snow robot simulation replay</title>
${style}
${overrides}
</head>
<body>
${simNoSource}
<script type="application/json" id="traces">${json}</script>
${script}
${heightReporter}
</body>
</html>
`;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "index.html"), out);
console.log(`Wrote public/robot-sim/index.html: "${pick.name}" only, ${(out.length / 1024).toFixed(0)} KB`);
