import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let failures = 0;

for (const file of ["agent_context.json", "docs/CURRENT.compact.json"]) {
  try {
    JSON.parse(readFileSync(join(root, file), "utf-8"));
    console.log(`[sync] OK ${file}`);
  } catch (error) {
    console.log(`[sync] FAIL ${file}: ${error.message}`);
    failures++;
  }
}

process.exit(failures ? 1 : 0);
