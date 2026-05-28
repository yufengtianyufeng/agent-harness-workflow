import { statSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const budgets = {
  "AGENTS.md": 6 * 1024,
  "CLAUDE.md": 16 * 1024,
  "docs/INDEX.md": 5 * 1024,
  "docs/CURRENT.compact.json": 2 * 1024,
};

let failures = 0;
for (const [file, budget] of Object.entries(budgets)) {
  try {
    const bytes = statSync(join(root, file)).size;
    const ok = bytes <= budget;
    console.log(`[context-budget] ${ok ? "OK" : "WARN"} ${file} ${(bytes / 1024).toFixed(1)}KB / ${(budget / 1024).toFixed(1)}KB`);
    if (!ok) failures++;
  } catch {
    console.log(`[context-budget] SKIP ${file}`);
  }
}
process.exit(failures ? 1 : 0);
