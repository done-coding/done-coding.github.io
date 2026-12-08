# 提示词管理

提示词的列表、版本历史与版本对比（`/ops/prompts`）。列表按名称或用途搜索，列出名称、用途、当前版本、更新人与更新时间；选中一条，详情分三个页签：当前版本（概要与正文预览）、历史版本（每版的说明、发布人与时间）、版本对比（选两个版本，逐行标出新增与删除）。固定底边「发布新版本」打开本页私有弹窗，以当前正文为初值改写并写版本说明，发布后成为当前版本；只有管理员身份看得到这个按钮。数据来自浏览器里的模拟后端（MSW 内存数据，刷新即复位）。

- 页面级组件选 `AppPageListDetailLayout`，`mode` 自动档：宽屏分栏、窄屏抽屉。
- 详情用 `TabsMain` 分页签；历史版本是 `spaces/history` 里 `embedded` 的单栏列表（`staticQuery` 带提示词 id），版本对比是 `spaces/compare`。两者按详情的 `fetchSeq` 重建：换一条或发布新版本后跟着更新。
- 逐行差异用 jsdiff（`diff` 包的 `diffLines`）：最常用的文本差异库、零依赖、自带类型，BSD-3-Clause。接入代码单独在 `spaces/compare/prompt-diff.ts`（旁边有单测），排版在 `spaces/compare/PromptDiff.vue`。
- 发布弹窗只有这一页用，按页面指南留在页面里：配置的 `modals` 交给页面容器，页面文件经 `v-model:modalRemote` 拿遥控器（`definePageModal` 声明、本页名字表 `PageModalMap`，页面文件用 `usePageModalRemote` 取遥控器与受检的 `open`，名字写错类型检查即报）；按钮用 `ActionBtn` 加 `v-permission` 指令按内容发布权限码隐藏（演示身份里没有单独的提示词权限码，借用 `contentPublish`）。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 281 | 51.9% | `config.tsx`、`modals/publish/config.tsx`、`page.route.ts`、`spaces/compare/config.tsx`、`spaces/history/config.tsx` |
| 页面文件 | 90 | 16.6% | `Index.vue`、`modals/publish/PublishModal.vue`、`spaces/compare/PromptCompare.vue`、`spaces/history/PromptHistory.vue` |
| 粘合 | 43 | 7.9% | `spaces/compare/prompt-diff.ts`（43） |
| 手写 | 127 | 23.5% | `components/PromptCurrent.vue`（37）、`spaces/compare/PromptDiff.vue`（90） |
| 合计 | 541 | 100% | |

第三方库（自身代码不计行）：`diff`。

手写与粘合的是什么：

- `components/PromptCurrent.vue`：手写 37 行；判据：插值、脚本逻辑。做什么：当前版本：概要与正文预览（用 Element Plus 描述列表与只读输入框）（手写）
- `spaces/compare/prompt-diff.ts`：粘合 43 行；判据：脚本逻辑。做什么：版本对比：逐行差异计算（jsdiff）（第三方成熟库 diff）
- `spaces/compare/PromptDiff.vue`：手写 90 行；判据：原生元素、插值、v-for、样式、脚本逻辑。做什么：版本对比：差异排版（增删记号、行号与底色）（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 提示词列表与搜索 | forge 配置与插槽 | `config.tsx` |
| 详情页签：当前版本、历史版本、版本对比 | forge 配置与插槽 | `Index.vue`、`config.tsx` |
| 当前版本：概要与正文预览（用 Element Plus 描述列表与只读输入框） | 手写 | `components/PromptCurrent.vue` |
| 历史版本列表（嵌入式列表） | forge 配置与插槽 | `spaces/history/config.tsx`、`spaces/history/PromptHistory.vue` |
| 版本对比：选两个版本 | forge 配置与插槽 | `spaces/compare/config.tsx`、`spaces/compare/PromptCompare.vue` |
| 版本对比：逐行差异计算（jsdiff） | 第三方成熟库 diff | `spaces/compare/prompt-diff.ts` |
| 版本对比：差异排版（增删记号、行号与底色） | 手写 | `spaces/compare/PromptDiff.vue` |
| 发布新版本（页面私有弹窗，只有管理员身份可见） | forge 配置与插槽 | `config.tsx`、`Index.vue`、`modals/publish/config.tsx`、`modals/publish/PublishModal.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（`mode` 自动档）
├─ 列表：`listLayoutProps`（`opsPromptList`、搜索 `searchList`：关键词；分栏时只留名称与当前版本 `ElTag`）
├─ 详情：`detailApi`（`opsPromptDetail`）+ `detailTitle` → `#detail`（作用域 `data`、`fetchSeq`）
│  └─ `TabsMain`（`detailTabs` / `activeTab`）
│     ├─ `#current` → `PromptCurrent`（components：`ElDescriptions` 概要 + 只读 `ElInput` 正文）
│     ├─ `#history` → `PromptHistory`（spaces/history：`AppPageListDetailLayout` `embedded`，`opsPromptVersionList` + `staticQuery`）
│     └─ `#compare` → `PromptCompare`（spaces/compare：`FormMain` 选旧版本、新版本）
│        └─ `PromptDiff`（`opsPromptDiffRows` 经 `diffLines` 算出逐行增删）
├─ 固定底边：`#detailBottom` → `ActionBtn`（v-permission `publishPermission`）→ `openPublish`
└─ 页面私有弹窗：`modals`（遥控器 `v-model:modalRemote`）
   └─ 弹窗 `PublishModal`：`ModalForm`（正文、版本说明）→ `opsPromptPublish` → `onDone` 重读详情并刷新列表
```
