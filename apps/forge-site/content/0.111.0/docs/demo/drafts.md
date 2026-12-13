# 稿件

稿件的列表与详情同页：左侧（窄屏为整页）搜索、分页列表，选中一条在右侧（窄屏为抽屉）预览封面、标签与 Markdown 正文，并在固定底边对这一条发布或退回。新建与编辑跳到 `/drafts/edit`；「快速新建」拉起全局弹窗 `quickCreate`。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 241 | 71.1% | `config.tsx`、`page.route.ts` |
| 页面文件 | 30 | 8.8% | `Index.vue` |
| 粘合 | 11 | 3.2% | `components/DraftPreview.vue`（11） |
| 手写 | 57 | 16.8% | `components/DraftPreview.vue`（57） |
| 合计 | 339 | 100% | |

第三方库（自身代码不计行）：`md-editor-v3`。

手写与粘合的是什么：

- `components/DraftPreview.vue`：粘合 11 行、手写 57 行；判据：原生元素、插值、v-for、样式。做什么：正文 Markdown 预览（第三方成熟库 md-editor-v3）；详情面板排版：封面、摘要、标签与正文（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 搜索、表格、分页、新建按钮、行操作 | forge 配置与插槽 | `config.tsx` |
| 导出 CSV | forge 配置与插槽 | `config.tsx` |
| 发布、退回（带确认） | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 正文 Markdown 预览 | 第三方成熟库 md-editor-v3 | `components/DraftPreview.vue` |
| 详情面板排版：封面、摘要、标签与正文 | 手写 | `components/DraftPreview.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`
├─ 列表：`listLayoutProps`（`(resolvedMode) => 配置`，分栏时只留标题、状态、操作三列）
│  ├─ 搜索：`list`（标题关键字、状态）
│  ├─ 列：`columns`（标题、标签、状态、作者、更新时间；操作列 `ActionBtnGroup` 编辑）
│  └─ 工具栏：`toolbar`（新建、快速新建 → `openGlobal`、导出 CSV → `exportCSV`）
├─ 详情：`detailApi` + `detailTitle` → `#detail`（`DraftPreview`：封面、标签、`MdPreview` 正文）
└─ 固定底边：`#detailBottom` → `ActionBtnGroup`（`detailActions`：发布、退回，带确认）
```

出界副作用经 handlers 传入：`goEdit`（跳编辑页）、`openGlobal`（拉全局弹窗）。发布、退回成功后调详情 scope 的 `refresh` 重读这一条，并 `refreshList` 刷新列表里的状态列。
