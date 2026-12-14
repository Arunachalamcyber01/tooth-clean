// Builds the static site for GitHub Pages and pushes it to the gh-pages branch.
// Usage: npm run deploy
import { execSync } from "node:child_process";
import { writeFileSync, rmSync } from "node:fs";

const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", ...opts });
const repo = "tooth-clean"; // GitHub repo name → site lives at /<repo>/

run("npx next build --webpack", { env: { ...process.env, STATIC_EXPORT: "1", BASE_PATH: `/${repo}` } });
writeFileSync("out/.nojekyll", "");

const remote = execSync("git remote get-url origin").toString().trim();
rmSync("out/.git", { recursive: true, force: true });
run("git init -q -b gh-pages", { cwd: "out" });
run("git add -A", { cwd: "out" });
run('git -c user.name="deploy" -c user.email="deploy@users.noreply.github.com" commit -q -m "Deploy site"', { cwd: "out" });
run(`git push -f ${remote} gh-pages`, { cwd: "out" });
console.log(`\nDeployed → https://<username>.github.io/${repo}/`);
