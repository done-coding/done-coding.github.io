# 切片查看

知识库切片的列表与正文（`/knowledge/chunks`）。左栏按所属文档、正文关键词筛切片；选中一条，右侧是切片正文的 Markdown 预览（序号、字数、命中次数）。从文档管理、检索测试、问答的引用来源跳进来时带 `?doc=<文档 id>`，文档作为一次性搜索条件叠加进来（界面可见，「重置」即回到全部）；再带 `?chunk=<切片 id>` 时直接选中那一条。有知识库管理权限的身份可在底边「编辑切片」。后端是浏览器里的模拟后端（MSW 内存数据，刷新即复位）：切片是模拟解析的结果，命中次数来自模拟检索，编辑只改内存里的这一份，不会重建任何索引。

- 页面级组件选 `AppPageListDetailLayout`，`mode` 自动档；`queryKey` 把当前切片镜像到 `?chunk=`。
- `?doc=` 用 forge 的 `useListDetailDeepLink` 生成搜索叠加值，在 `#list` 里交给 `ListLayout` 的 `searchOverlay`。它的选中键（`queryKey`）本页没用：本页要按「所属文档」这个外键筛，选中的是切片。
- 正文预览用 md-editor-v3 的 `MdPreview`（第三方只放在详情插槽里的子组件），主题按应用深浅色切换。
- 编辑切片是对「当前这一条」的操作，放 `#detailBottom`，`ActionBtn` 加 `v-permission` 按 `knowledgeManage` 隐藏；编辑本身是页面私有弹窗，保存后重读详情并刷新列表。
- 在「回答带引用来源的问题」路径的第 2 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 224 | 66.9% | `config.tsx`、`modals/edit/config.tsx`、`page.route.ts` |
| 页面文件 | 59 | 17.6% | `Index.vue`、`modals/edit/EditModal.vue` |
| 粘合 | 10 | 3.0% | `components/ChunkPreview.vue`（10） |
| 手写 | 42 | 12.5% | `components/ChunkPreview.vue`（42） |
| 合计 | 335 | 100% | |

第三方库（自身代码不计行）：`md-editor-v3`。

手写与粘合的是什么：

- `components/ChunkPreview.vue`：粘合 10 行、手写 42 行；判据：原生元素、插值、样式。做什么：切片正文 Markdown 预览（主题跟随深浅色）（第三方成熟库 md-editor-v3）；切片信息排版：序号、字数、命中次数、编辑时间（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 切片列表：按文档、正文关键词筛选，?doc= 深链叠加进搜索条件，?chunk= 直接选中 | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 编辑切片（页面私有弹窗；固定底边按钮按身份隐藏） | forge 配置与插槽 | `config.tsx`、`Index.vue`、`modals/edit/config.tsx`、`modals/edit/EditModal.vue` |
| 切片正文 Markdown 预览（主题跟随深浅色） | 第三方成熟库 md-editor-v3 | `components/ChunkPreview.vue` |
| 切片信息排版：序号、字数、命中次数、编辑时间 | 手写 | `components/ChunkPreview.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（`mode` 自动档、`queryKey` 镜像当前切片）
├─ `#top`：`PathSteps`（路径步骤条）
├─ 列表：`#list` → `ListLayout`（`listProps` 整体 v-bind；`searchOverlay` 来自 `useListDetailDeepLink`）
│  ├─ 配置：`listLayoutProps`（`knowledgeChunkList`）
│  ├─ 搜索：`searchList`（文档 `FormSelect` 取 `knowledgeDocAll`、正文关键词）
│  └─ 列：`fullColumns` / `narrowColumns`（第几段与文档、字数、命中）
├─ 详情：`detailApi`（`knowledgeChunkDetail`）+ `detailTitle` → `#detail`
│  └─ `ChunkPreview`（components：序号、字数、命中 + md-editor-v3 `MdPreview`）
├─ 固定底边：`#detailBottom` → `ActionBtn`（v-permission 隐藏）→ `edit` → `openEdit`
└─ 页面私有弹窗：`modals`（遥控器 v-model:modalRemote）
   └─ `EditModal`：`ModalForm`（正文）→ `knowledgeChunkSave`
```
