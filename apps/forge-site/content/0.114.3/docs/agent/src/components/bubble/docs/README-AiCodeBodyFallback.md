# AiCodeBodyFallback（代码块正文兜底 · 内部件）

> `AiCodeBodyFallback` 是 `@done-coding/forge-kit-agent` 的内部组件，没有单独导出，不能直接引入。

> 内部件，不导出。由 `useCodeXSlot` 与 `AiCodeHeaderControl` 一起挂在 XMarkdown 的 `codeHeaderControl` 插槽里，AiDialogue / AiMessageList 自动装配。

底层 vue-element-plus-x 的代码块正文只来自 shiki 高亮结果（`renderLines`）：高亮件首次按需加载，慢网络下要等几秒，高亮失败则永远为空。本件在 `renderLines` 为空时把原始代码（`raw.content`）以纯文本放进该代码块的 `<code>` 元素；高亮结果一到即撤下，由库的高亮行接替。折叠时随 `<code>` 一起隐藏。

## API

### Props

| name        | type              | 默认 | 语义                                                       |
| ----------- | ----------------- | ---- | ---------------------------------------------------------- |
| `codeBlock` | `CodeBlockExpose` | —    | 库注入的代码块 expose；只读 `raw.content` 与 `renderLines` |

### Emits / Slots / Expose

无。

### DOM

`div.ai-code-fallback`（`white-space: pre`），经 Teleport 挂到所在 `.pre-md > code` 末尾；找不到目标元素时不渲染。挂载与每次更新后复核目标：上游重建 `<code>` 时改挂到新节点。上游只在高亮成功后整体替换 `renderLines`、从不清空，流式更新期间旧高亮行一直在，兜底不会回闪。
