import { spawnSync } from "child_process";

function run(command, args) {
  const { status } = spawnSync(command, args, { stdio: "inherit", shell: false });
  if (status !== 0) {
    process.exit(status ?? 1);
  }
}

run("npx", ["tsc"]);
// Invoke Vite via node to avoid execute-bit issues on some build hosts.
run("node", ["./node_modules/vite/bin/vite.js", "build"]);
