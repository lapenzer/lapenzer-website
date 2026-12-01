import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, rmSync } from "node:fs";

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit", shell: process.platform === "win32" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + " failed: " + result.status);
}
const config = "open-next.config.ts";
if (existsSync(config)) throw new Error("Unexpected existing OpenNext config; refusing to replace it.");
// Keep the committed application lockfile and production build unchanged.
const originalManifest = readFileSync("package.json", "utf8");
const previewManifest = JSON.parse(originalManifest);
previewManifest.dependencies.next = "16.4.6";
previewManifest.devDependencies["eslint-config-next"] = "16.4.6";
// 1.20.12+ includes the upstream Next.js 16.4 preview-props manifest fix.
previewManifest.devDependencies["@opennextjs/cloudflare"] = "1.20.17";
previewManifest.devDependencies.wrangler = "4.169.1";
// The registry returned 404 for 3.973.33; use the preceding published release.
previewManifest.overrides = { ...previewManifest.overrides, "@aws-sdk/credential-provider-ini": "3.973.32" };
try {
  writeFileSync("package.json", JSON.stringify(previewManifest, null, 2) + "\n");
  run("npm", ["install", "--no-save", "--package-lock=false", "--no-audit", "--no-fund", "--prefer-online", "--fetch-retries=3"]);
  run("npm", ["ls", "next", "@opennextjs/cloudflare", "wrangler", "--depth=0"]);
  writeFileSync(config, 'import { defineCloudflareConfig } from "@opennextjs/cloudflare";\nexport default defineCloudflareConfig({});\n', { flag: "wx" });
  run("npx", ["--no-install", "opennextjs-cloudflare", "build", "--config", "wrangler.preview.jsonc"]);
  if (!existsSync(".open-next/worker.js") || !existsSync(".open-next/assets")) throw new Error("Missing OpenNext Worker output");
} finally {
  rmSync(config, { force: true });
  writeFileSync("package.json", originalManifest);
}
