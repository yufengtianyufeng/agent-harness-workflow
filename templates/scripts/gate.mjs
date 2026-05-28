const mode = process.argv[2] || "status";

if (mode === "status") {
  console.log("[GATE] status: template placeholder; configure project-specific checks");
  process.exit(0);
}

console.log(`[GATE] ${mode}: configure this command for the target project`);
process.exit(0);
