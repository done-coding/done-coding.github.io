# 编辑稿件

新建与编辑同一页：`?id=` 有则按 id 取详情回填（编辑），没有则直接渲染空表（新建）。表单含标题、摘要、标签、封面上传与 Markdown 正文，右上角魔棒是 AI 帮写；底边保存后回到稿件列表，「选封面素材」拉起全局弹窗 `assetPicker` 把选中的图片写进封面。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 207 | 68.8% | `config.tsx`、`page.route.ts`、`spaces/draft-form/config.tsx` |
| 页面文件 | 0 | 0.0% | — |
| 粘合 | 31 | 10.3% | `components/MarkdownField.vue`（31） |
| 手写 | 63 | 20.9% | `components/MarkdownField.vue`（6）、`Index.vue`（36）、`spaces/draft-form/DraftForm.vue`（21） |
| 合计 | 301 | 100% | |

第三方库（自身代码不计行）：`md-editor-v3`。

手写与粘合的是什么：

- `components/MarkdownField.vue`：粘合 31 行、手写 6 行；判据：样式。做什么：正文 Markdown 编辑（第三方成熟库 md-editor-v3）；把 Markdown 编辑器包成表单项（v-model 接线与暗色跟随）（手写）
- `Index.vue`：手写 36 行；判据：脚本逻辑。做什么：按路由参数切新建与编辑，底边操作条接线（手写）
- `spaces/draft-form/DraftForm.vue`：手写 21 行；判据：脚本逻辑。做什么：表单回填与提交前校验（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 标题、标签、封面上传、校验 | forge 配置与插槽 | `spaces/draft-form/config.tsx` |
| 正文 Markdown 编辑 | 第三方成熟库 md-editor-v3 | `components/MarkdownField.vue` |
| 把 Markdown 编辑器包成表单项（v-model 接线与暗色跟随） | 手写 | `components/MarkdownField.vue` |
| AI 帮写：按表单结构流式填表 | forge-kit | `spaces/draft-form/config.tsx` |
| 保存、选封面素材 | forge 配置与插槽 | `config.tsx` |
| 按路由参数切新建与编辑，底边操作条接线 | 手写 | `Index.vue` |
| 表单回填与提交前校验 | 手写 | `spaces/draft-form/DraftForm.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageDetail`
├─ 内容：`detailApi` + `id`（仅编辑时给）、`detailTitle`
│  └─ `#detail` → 空间 `DraftForm`（`spaces/draft-form/`）
│     └─ `FormMain`：`list`（标题、摘要、标签 `FormSelect`、封面 `FormUploadImage`、正文 `MarkdownField`）
│        └─ AI 帮写：`aiFillTrigger`（`LlmJsonTrigger`，`sseUrl` + `model`）、`description`
└─ 固定底边：`#detailBottom` → `ActionBtnGroup`（`bottomActions`：保存、选封面素材 → `openGlobal`）
```

- 表单空间自带配置 `useDraftEditDraftFormConfig`；页面经 handlers 的 `collect`（校验并取提交数据）、`setCover` 与它通信。
- AI 帮写走 `FormMain` 的 `aiFillTrigger` 插座：`getSchema` 由 FormMain 用 `getFormAiSchema(list, data)` 给出，`onData` 落表、高亮并返回撤销回执；封面字段 `aiIgnore`。
- 封面上传不发网络请求：用浏览器本地地址（`URL.createObjectURL`）当作上传结果。
