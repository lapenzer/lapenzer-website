import { spawnSync } from "node:child_process";
import { existsSync, writeFileSync, rmSync } from "node:fs";

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit", shell: process.platform === "win32" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + " failed: " + result.status);
}
const config = "open-next.config.ts";
if (existsSync(config)) throw new Error("Unexpected existing OpenNext config; refusing to replace it.");
run("npm", ["install", "--no-save", "--package-lock=false", "--no-audit", "--no-fund", "@opennextjs/cloudflare@1.20.6", "wrangler@4.169.1"]);
writeFileSync(config, 'import { defineCloudflareConfig } from "@opennextjs/cloudflare";\nexport default defineCloudflareConfig({});\n', { flag: "wx" });
try {
  run("npx", ["--no-install", "opennextjs-cloudflare", "build", "--config", "wrangler.preview.jsonc"]);
  if (!existsSync(".open-next/worker.js") || !existsSync(".open-next/assets")) throw new Error("Missing OpenNext Worker output");
} finally {
  rmSync(config, { force: true });
}
