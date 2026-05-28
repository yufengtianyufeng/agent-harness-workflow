import { existsSync, readdirSync, readFileSync, statSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const jsonMode = process.argv.includes("--json");

function readJson(path) {
  try {
    return JSON.parse(readFileSync(join(root, path), "utf-8"));
  } catch (error) {
    return { __error: error.message };
  }
}

function exists(path) {
  return existsSync(join(root, path));
}

function size(path) {
  try {
    return statSync(join(root, path)).size;
  } catch {
    return 0;
  }
}

function kb(bytes) {
  return `${(bytes / 1024).toFixed(1)}KB`;
}

function threshold(value, recommended, required) {
  if (value >= required) return "required";
  if (value >= recommended) return "recommended";
  return "not_needed";
}

const compact = readJson("docs/CURRENT.compact.json");
const context = readJson("agent_context.json");
const indexText = exists("docs/INDEX.md") ? readFileSync(join(root, "docs/INDEX.md"), "utf-8") : "";
const reviewBlock = indexText.match(/## Code Review[\s\S]*?```text\n([\s\S]*?)```/);
const reviewHeavy = reviewBlock ? reviewBlock[1].includes("CLAUDE.md") && !reviewBlock[1].includes("Optional") : false;

let handoffCount = 0;
try {
  handoffCount = readdirSync(join(root, "docs/handoffs")).filter((file) => file.endsWith(".md")).length;
} catch {}

const budgets = {
  "AGENTS.md": 6 * 1024,
  "CLAUDE.md": 16 * 1024,
  "docs/INDEX.md": 5 * 1024,
  "docs/CURRENT.compact.json": 2 * 1024,
};
const overBudget = Object.entries(budgets).filter(([file, budget]) => size(file) > budget);

const triggers = {
  current_compact: {
    status: compact.__error ? "required" : "not_needed",
    reasons: compact.__error ? [compact.__error] : ["compact current exists and parses"],
  },
  agent_context: {
    status: context.__error ? "required" : "not_needed",
    reasons: context.__error ? [context.__error] : ["agent_context exists and parses"],
  },
  review_route: {
    status: reviewHeavy ? "recommended" : "not_needed",
    reasons: [reviewHeavy ? "review route is heavy" : "review route is lightweight"],
  },
  context_budget: {
    status: overBudget.length ? "required" : "not_needed",
    reasons: overBudget.length ? overBudget.map(([file, budget]) => `${file} ${kb(size(file))} > ${kb(budget)}`) : ["all context budgets are within limits"],
  },
  spec_metadata: {
    status: threshold(handoffCount, 10, 15),
    reasons: [`handoff detail files: ${handoffCount}`],
  },
};

const penalty = Object.values(triggers).reduce((total, item) => total + (item.status === "required" ? 0.7 : item.status === "recommended" ? 0.3 : 0), 0);
const result = { score: Number(Math.max(0, 10 - penalty).toFixed(1)), triggers };

if (jsonMode) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`[HARNESS] score: ${result.score}/10`);
  for (const [name, item] of Object.entries(triggers)) {
    console.log(`\n[TRIGGER] ${name}: ${item.status}`);
    for (const reason of item.reasons) console.log(`- ${reason}`);
  }
}

process.exit(Object.values(triggers).some((item) => item.status === "required") ? 1 : 0);
