// Builds a static copy of the site into ./out (for Cloudflare Pages / any static host).
import { execSync } from "node:child_process";
execSync("npx next build --webpack", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });
