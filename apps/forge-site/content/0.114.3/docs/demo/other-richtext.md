# 富文本编辑

「其他形态」组的第一页（`/other/richtext`）：编辑一篇活动公告的标题与富文本正文，正文以 HTML 进出。工具栏可加粗、斜体、设二级标题、无序 / 有序列表、引用、撤销与重做；底边「保存」先校验，再提交 `otherRichDocSave`，成功提示后重拉，详情标题上的最近保存时间随之更新。后端是模拟的：文档存在浏览器里的模拟后端（MSW，刷新即复位），没有真实存储。

- 页面级组件选 `AppPageDetail`：演示只有一篇文档，`id` 写死为它；取数后就地回填 `FormMain`。
- 编辑器用 Tiptap（`@tiptap/vue-3` 的 `useEditor` / `EditorContent` + `@tiptap/starter-kit`，MIT），接入写在单独的适配组件 `components/RichTextField.vue`：作表单项 `render` 使用，v-model 进出 HTML。
- 工具栏按钮是 forge 的 `ActionBtnGroup`，按钮清单（文字、顺序、激活与可用态）配在页面配置里，只按命令名说话；命令名到 Tiptap 链式命令的映射在适配组件里。
- Tiptap 不带样式，编辑区的颜色、边框只用 `--el-*` / `--dc-core-*` 变量，外框是 `ElCard`，深浅色与主题风格切换都跟着变。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 133 | 51.8% | `config.tsx`、`page.route.ts` |
| 页面文件 | 33 | 12.8% | `Index.vue` |
| 粘合 | 61 | 23.7% | `components/RichTextField.vue`（61） |
| 手写 | 30 | 11.7% | `components/RichTextField.vue`（30） |
| 合计 | 257 | 100% | |

第三方库（自身代码不计行）：`@tiptap/starter-kit`、`@tiptap/vue-3`。

手写与粘合的是什么：

- `components/RichTextField.vue`：粘合 61 行、手写 30 行；判据：样式、脚本逻辑。做什么：富文本正文编辑：HTML 进出（Tiptap StarterKit）（第三方成熟库 @tiptap/vue-3）；把 Tiptap 包成表单项：v-model 接线、命令名映射到编辑器命令、编辑区样式只用主题变量（深浅色跟随）（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 富文本页容器：取文档回填标题与正文，底边保存（保存后重拉，详情标题显示最近保存时间） | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 富文本工具栏按钮清单：加粗、斜体、标题、无序 / 有序列表、引用、撤销重做（激活与可用态随光标） | forge 配置与插槽 | `config.tsx` |
| 富文本正文编辑：HTML 进出（Tiptap StarterKit） | 第三方成熟库 @tiptap/vue-3 | `components/RichTextField.vue` |
| 把 Tiptap 包成表单项：v-model 接线、命令名映射到编辑器命令、编辑区样式只用主题变量（深浅色跟随） | 手写 | `components/RichTextField.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageDetail`（`detailApi` = `otherRichDocDetail` + 回填表单，`id` 固定，`detailTitle` 显示最近保存时间）
├─ 内容：`#detail`
│  └─ `FormMain`（`form`：`title` 标题 `ElInput`、`html` 正文 `RichTextField`）
│     └─ `RichTextField`（components：`ElCard` 外框 + Tiptap `EditorContent`）
│        └─ 卡片头：`ActionBtnGroup`（`toolbar`，按 `OTHER_RICHTEXT_TOOLBAR_COMMANDS` 排：加粗、斜体、标题、无序列表、有序列表、引用、撤销、重做；`ctx` = `editorCtx`）
└─ 固定底边：`#detailBottom`
   └─ `ActionBtn` 保存 → `save`（校验 → `otherRichDocSave` → 提示 → `refresh`）
```
