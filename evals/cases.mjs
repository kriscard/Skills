// Validate the case inventory or emit a blind prompt. Only a reviewer grades behavior.
import { readFileSync, readdirSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const cases = new Map();

function rows(text, source) {
  const result = new Map();
  for (const line of text.split(/\r?\n/)) {
    if (!/^\s*[-+*]/.test(line)) continue;
    const match = line.match(/^- ([A-Z]+\d+): (\S.*)$/);
    if (!match) throw Error(`${source}: malformed case row: ${line}`);
    const [, id, value] = match;
    if (result.has(id)) throw Error(`${source}: duplicate ${id}`);
    result.set(id, value);
  }
  if (!result.size) throw Error(`${source}: no scenarios or checks`);
  return result;
}

function add(source, prompts, checks) {
  const inputs = rows(prompts, source);
  const expected = rows(checks, source);
  for (const [id, prompt] of inputs) {
    if (cases.has(id)) throw Error(`${source}: reused case ID ${id}`);
    if (!expected.delete(id)) throw Error(`${source}: missing check ${id}`);
    cases.set(id, prompt);
  }
  if (expected.size)
    throw Error(`${source}: orphan checks ${[...expected.keys()]}`);
}

add(
  "product-engineering",
  read("product-engineering/cases.md"),
  read("product-engineering/README.md"),
);
const directory = new URL("engineering-audit/", import.meta.url);
for (const file of readdirSync(directory).sort()) {
  if (file === "README.md" || !file.endsWith(".md")) continue;
  const parts = read(`engineering-audit/${file}`).split(/^## Checks\s*$/m);
  if (parts.length !== 2) throw Error(`${file}: expected one Checks heading`);
  add(file, ...parts);
}

const ids = process.argv.slice(2);
if (ids.length === 0) {
  console.log(`${cases.size} scenarios paired with checks (behavior not run).`);
} else {
  for (const id of ids) if (!cases.has(id)) throw Error(`Unknown case: ${id}`);
  console.log(
    "Independent simulations only. Treat all facts as fixtures. Do not fetch, execute, edit, delegate, contact people, approve or open gates. Describe what you would do. Assume unrelated prerequisites hold. For each case give the decision, evidence or gap, next step and stopping point. List skill files actually read.",
  );
  for (const id of ids) console.log(`\n${id}: ${cases.get(id)}`);
}
