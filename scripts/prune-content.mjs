// 删除各产品站 content/ 下超出保留规则、不再发布的版本目录。规则见 site-kit README「历史版本保留」。
// 用法：node scripts/prune-content.mjs [--dry-run]
import { existsSync, readFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { retiredVersions } from "../packages/site-kit/content.mjs";

const repo = resolve(import.meta.dirname, "..");
const dryRun = process.argv.includes("--dry-run");
const { apps } = JSON.parse(
  readFileSync(join(repo, "site.config.json"), "utf8"),
);

let total = 0;
for (const { name, dir } of apps) {
  const contentRoot = join(repo, dir, "content");
  if (!existsSync(contentRoot)) {
    continue;
  }
  for (const version of retiredVersions(contentRoot)) {
    total += 1;
    console.log(`${dryRun ? "将删除" : "删除"}：${name} ${version}`);
    if (!dryRun) {
      rmSync(join(contentRoot, version), { recursive: true });
    }
  }
}
console.log(total === 0 ? "没有超出保留规则的版本" : `共 ${total} 个版本`);
