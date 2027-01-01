# AiMarkdown（内部件 · 仅 API）

> `AiMarkdown` 是 `@done-coding/forge-kit-agent` 的内部组件，没有单独导出，不能直接引入。

> 内部件，[MUST NOT] 当公共组件用。回答正文的一段：按 `AiConfigProvider` 的 `markdown` 开关决定用 Markdown 还是纯文本显示。

## API

### Props

| name        | type                            | 默认   | 语义                                                                                                   |
| ----------- | ------------------------------- | ------ | ------------------------------------------------------------------------------------------------------ |
| `text`      | `string`（必填）                | —      | 本段文本                                                                                               |
| `codeXSlot` | `CodeBlockHeaderExpose`（必填） | —      | 代码块头部控制（useCodeXSlot 产物）                                                                    |
| `allowHtml` | `boolean?`                      | `true` | markdown 允许内联 HTML                                                                                 |
| `segment`   | `"think" \| "answer"?`          | —      | 本段来自 `<think>` 切分：`think` 思考段、`answer` 其后的答复段；只影响纯文本显示（去掉标记与紧邻换行） |

### Emits / Slots / Expose

无

## 机制契约

- `AiMarkdownRender` 是唯一引用 `XMarkdown` 与 `rehype-harden` 的文件，[MUST] 只经 `hooks/markdown-renderer.ts` 动态引入；别处静态引用它，或从 `vue-element-plus-x` 主入口引入任何运行时内容，都会把 Markdown 脚本带回应用首屏。其他上游组件从 `vue-element-plus-x/es/<组件>/index.js` 引入。
- 渲染件全应用只加载一次，加载后新挂载的正文同步渲染，不再经过纯文本。
- 加载前显示纯文本；到达时用当时的完整文本挂载渲染件，首帧即有内容。加载失败保持纯文本，下一段正文挂载时重试。
- 替换会改变高度：消息列表原本停在底部时继续停在底部，用户已往上翻则不动（`hooks/use-markdown-stick.ts`）。
