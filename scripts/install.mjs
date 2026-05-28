import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "fs";
import { execFileSync } from "child_process";
import { basename, dirname, isAbsolute, join, relative, resolve } from "path";
import { fileURLToPath } from "url";

const workflowRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const targetArg = process.argv.slice(2).find((item) => !item.startsWith("--"));
const targetRoot = targetArg
  ? isAbsolute(targetArg)
    ? targetArg
    : resolve(process.cwd(), targetArg)
  : process.cwd();

function argValue(name, fallback) {
  const prefix = `--${name}=`;
  const arg = process.argv.find((item) => item.startsWith(prefix));
  return arg ? arg.slice(prefix.length) : fallback;
}

function loadPackageJson() {
  const packagePath = join(targetRoot, "package.json");
  if (!existsSync(packagePath)) return null;
  return JSON.parse(readFileSync(packagePath, "utf-8").replace(/^\uFEFF/, ""));
}

function hasScript(pkg, name) {
  return Boolean(pkg?.scripts?.[name]);
}

function firstScript(pkg, names, fallback) {
  const found = names.find((name) => hasScript(pkg, name));
  return found ? `npm run ${found}` : fallback;
}

function detectDevServer(pkg) {
  const scripts = Object.values(pkg?.scripts || {}).join(" ");
  const deps = { ...pkg?.dependencies, ...pkg?.devDependencies };
  if (scripts.includes("next") || deps.next) return "http://localhost:3000";
  if (scripts.includes("astro") || deps.astro) return "http://localhost:4321";
  if (scripts.includes("vite") || deps.vite) return "http://localhost:5173";
  return "http://localhost:3000";
}

const packageJson = loadPackageJson();
const projectName = argValue("project", packageJson?.name || basename(targetRoot));
const detectedTypecheck = firstScript(
  packageJson,
  ["test:type", "typecheck", "check-types", "tsc", "build"],
  hasScript(packageJson, "test") ? "npm test" : "echo Configure TYPECHECK_COMMAND"
);
const typecheck = argValue("typecheck", detectedTypecheck);
const quickTest = argValue("quick-test", firstScript(packageJson, ["test:quick", "test", "check"], typecheck));
const releaseTest = argValue("release-test", firstScript(packageJson, ["test:release", "test:all", "test"], quickTest));
const devServer = argValue("dev-server", detectDevServer(packageJson));
const skipPostinstall = process.argv.includes("--skip-postinstall");

const replacements = {
  "<PROJECT_NAME>": projectName,
  "<CURRENT_PHASE>": "setup",
  "<CURRENT_STATUS>": "harness_installed",
  "<DEV_SERVER_URL>": devServer,
  "<TYPECHECK_COMMAND>": typecheck,
  "<QUICK_TEST_COMMAND>": quickTest,
  "<RELEASE_TEST_COMMAND>": releaseTest,
  "\"<RISK_AREAS>\"": "\"CLAUDE.md\", \"AGENTS.md\", \"agent_context.json\"",
};

function copyTree(source, destination) {
  mkdirSync(destination, { recursive: true });
  for (const entry of readdirSync(source)) {
    const sourcePath = join(source, entry);
    const destinationPath = join(destination, entry);
    if (statSync(sourcePath).isDirectory()) {
      copyTree(sourcePath, destinationPath);
      continue;
    }

    let text = readFileSync(sourcePath, "utf-8");
    for (const [from, to] of Object.entries(replacements)) {
      text = text.split(from).join(to);
    }
    writeFileSync(destinationPath, text, "utf-8");
    console.log(`[install] wrote ${relative(targetRoot, destinationPath)}`);
  }
}

function updatePackageJson() {
  const packagePath = join(targetRoot, "package.json");
  if (!existsSync(packagePath)) {
    console.log("[install] package.json not found; skipped npm scripts");
    return;
  }

  const pkg = loadPackageJson();
  pkg.scripts = pkg.scripts || {};
  pkg.scripts["harness:health"] ||= "node scripts/harness-health.mjs";
  pkg.scripts["check:context-budget"] ||= "node scripts/check-context-budget.mjs";
  pkg.scripts["check:compact-sync"] ||= "node scripts/check-compact-sync.mjs";
  pkg.scripts["gate:status"] ||= "node scripts/gate.mjs status";
  writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`, "utf-8");
  console.log("[install] updated package.json scripts");
}

function runCommand(command, args) {
  try {
    const output = execFileSync(command, args, {
      cwd: targetRoot,
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { ok: true, output: output.trim() };
  } catch (error) {
    return {
      ok: false,
      output: `${error.stdout || ""}${error.stderr || error.message}`.trim(),
    };
  }
}

function writeReport(results) {
  const report = [
    "# Agent Harness Install Report",
    "",
    `- Project: ${projectName}`,
    `- Dev server: ${devServer}`,
    `- Typecheck: ${typecheck}`,
    `- Quick test: ${quickTest}`,
    `- Release test: ${releaseTest}`,
    "",
    "## Post-install Checks",
    "",
    ...results.map((result) => `- ${result.name}: ${result.ok ? "PASS" : "CHECK"}${result.note ? ` - ${result.note}` : ""}`),
    "",
    "## Next Agent Prompt",
    "",
    "```text",
    "Follow AGENTS.md. Run harness health first, then use the lightest safe mode for the task.",
    "```",
    "",
  ].join("\n");

  writeFileSync(join(targetRoot, "docs/AGENT_HARNESS_INSTALL_REPORT.md"), report, "utf-8");
  console.log("[install] wrote docs/AGENT_HARNESS_INSTALL_REPORT.md");
}

function firstMeaningfulLine(output, fallback) {
  return (
    output
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line && !line.startsWith(">")) || fallback
  );
}

function postInstall() {
  if (skipPostinstall) {
    console.log("[install] skipped post-install checks");
    return;
  }

  const results = [];
  const healthCommand = existsSync(join(targetRoot, "package.json"))
    ? process.platform === "win32"
      ? ["cmd.exe", ["/c", "npm run harness:health"]]
      : ["sh", ["-lc", "npm run harness:health"]]
    : ["node", ["scripts/harness-health.mjs"]];

  const health = runCommand(...healthCommand);
  results.push({
    name: "harness health",
    ok: health.ok,
    note: health.ok ? firstMeaningfulLine(health.output, "health check passed") : "run manually and inspect output",
  });

  const budget = runCommand("node", ["scripts/check-context-budget.mjs"]);
  results.push({
    name: "context budget",
    ok: budget.ok,
    note: budget.ok ? "within limits" : "inspect budget warnings",
  });

  const sync = runCommand("node", ["scripts/check-compact-sync.mjs"]);
  results.push({
    name: "compact sync",
    ok: sync.ok,
    note: sync.ok ? "JSON files parse" : "inspect sync output",
  });

  if (typecheck && !typecheck.startsWith("echo ")) {
    const typecheckResult = runCommand(
      process.platform === "win32" ? "cmd.exe" : "sh",
      process.platform === "win32" ? ["/c", typecheck] : ["-lc", typecheck]
    );
    results.push({
      name: "detected typecheck",
      ok: typecheckResult.ok,
      note: typecheckResult.ok ? "command passed" : "detected command needs project review",
    });
  } else {
    results.push({
      name: "detected typecheck",
      ok: false,
      note: "no typecheck command detected; configure later",
    });
  }

  writeReport(results);

  for (const result of results) {
    console.log(`[postinstall] ${result.ok ? "PASS" : "CHECK"} ${result.name}${result.note ? ` — ${result.note}` : ""}`);
  }
}

copyTree(join(workflowRoot, "templates"), targetRoot);
updatePackageJson();
postInstall();

console.log("\n[install] done");
console.log(`[install] project: ${projectName}`);
console.log(`[install] dev server: ${devServer}`);
console.log(`[install] typecheck: ${typecheck}`);
console.log("[install] next: give future agents this prompt: Follow AGENTS.md.");
