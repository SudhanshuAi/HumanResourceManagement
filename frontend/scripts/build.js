import { spawnSync } from "child_process";

function run(command, args) {
  const { status } = spawnSync(command, args, { stdio: "inherit", shell: false });
  if (status !== 0) {
    process.exit(status ?? 1);
  }
}

run("npx", ["tsc"]);
run("npx", ["vite", "build"]);
