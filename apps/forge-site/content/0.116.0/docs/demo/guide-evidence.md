# 靠什么保证可靠

「看它是怎么做出来的」入口下的工程证据（`/how/evidence`）：forge 已有的检查各保证什么、命令、去哪看、什么时候跑——全量检查、公开面与契约、组件契约、页面端到端、视觉回归、隔离消费、本演示的构成数字、橱窗里的说明。不堆数字。

- 只列真实存在的检查：`config.spec.ts` 核对每条命令对应的脚本在根或演示应用的 `package.json` 里、每个路径在仓库里存在，标为流水线自动跑的确实包含在全量检查里。
- 演示应用的端到端用例在本机跑，不在流水线里，页面上照实写明。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 113 | 47.7% | `config.tsx`、`page.route.ts` |
| 页面文件 | 15 | 6.3% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 109 | 46.0% | `components/EvidenceList.vue`（109） |
| 合计 | 237 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/EvidenceList.vue`：手写 109 行；判据：原生元素、插值、v-for、样式。做什么：证据卡片：标题、跑的时机、保证什么、命令与路径（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 工程证据清单：每项保证什么、命令、去哪看、什么时候跑（单测核对命令与路径真实存在） | forge 配置与插槽 | `config.tsx`、`Index.vue`、`page.route.ts` |
| 证据卡片：标题、跑的时机、保证什么、命令与路径 | 手写 | `components/EvidenceList.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered`、`contentMaxWidth`）
└─ 默认插槽：`EvidenceList`（components：`items` 逐项卡片，`whenLabel` 跑的时机）
```
