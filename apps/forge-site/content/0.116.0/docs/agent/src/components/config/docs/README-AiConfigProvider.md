# AiConfigProvider（对话根容器）

> 引入：`import { AiConfigProvider } from "@done-coding/forge-kit-agent";`（安装包 `@done-coding/forge-kit-agent`）

> 对话组件的根容器：[MUST] 包裹对话组件——两件事：① 主题变量挂值（`useAiModuleTheme`，`--dc-agent-*` 三级 fallback 链）；② expose 通道 provide（`useAiExposeProvide`，会话 expose 的全局出口）。透传渲染默认插槽，零视觉。

## 定位

- **对话场景必包根**：AiDialogue / AiDialogueGroup / AiMessageList / AiSender 的对话场景 [MUST] 放其内——主题变量 + expose 通道二者缺一对话组件即不完整
- **何时不用**：无对话组件的普通 UI 区域不需要；`isDarkTheme` 由宿主页面持有（与 app 亮暗态联动）
- 内部实现（不导出）：`useAiModuleTheme(getIsDark)` / `useAiExposeProvide()`

## 快速上手（最小可用）

```html
<AiConfigProvider :is-dark-theme="isDark">
  <AiDialogue userName="demo-user" />
</AiConfigProvider>
```

**要点**：

- `isDarkTheme` 与宿主亮暗态联动（如 App 的 `isDark` ref）；组件内无自管暗色状态
- 主题变量域 `--dc-agent-*`：值 = `var(--dc-core-*, var(--el-*, 默认))`——宿主已接入 admin-core 主题时随风格 + 亮暗自适配；未接入时退 element-plus 色系（默认亮色兜底）
- expose 通道：provide 后任意后代 `useAiExposeInject().aiExpose` 可取（sender/bubbleList/ask/sessionOperate/sessionExposeMap）——如外部「快捷提问」按钮调 `aiExpose.ask({ value })`

## 能力边界 / 按需使用

- **`isDarkTheme` 响应式**：随 app 亮暗切换即重挂主题（内部 watch）——消费方持有亮暗态即可，无需其它配置
- **多实例并存**：expose 通道每 Provider 独立 provide——多对话模块隔离场景可各自包 Provider（共享同一 Provider 时 expose 为全局单份）
- **主题细节**：`--dc-agent-*` 全量 token 与默认值见 `src/hooks/theme.ts`（`AGENT_UI_DENSITY_TOKENS` + DEFAULTS 真相表）；消费方覆盖走同名前缀 CSS 变量

## API

> ⚠️ 以组件源码为真相源；与文档冲突时以源码为准。

### Props

| name             | type                | 默认                   | 语义                                                                                                                                                                                  |
| ---------------- | ------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isDarkTheme`    | `boolean`（必填）   | —                      | 亮暗主题开关（驱动 `--dc-agent-*` 暗色派生）                                                                                                                                          |
| `markdown`       | `boolean?`          | `true`                 | 回答正文是否按 Markdown 显示；`false` 时按纯文本显示且不加载 Markdown 相关脚本，见下「关闭 Markdown 渲染」                                                                            |
| `markdownSafety` | `AiMarkdownSafety?` | 全部取默认（开启净化） | 回答正文 Markdown 的链接、图片与 mermaid 净化（链接与图片由 rehype-harden 过滤），provide 给子树内所有对话组件（AiDialogue / AiDialogueGroup / AiMessageList）；见下「Markdown 净化」 |

### 关闭 Markdown 渲染（`markdown`）

回答正文默认按 Markdown 显示。Markdown 解析、公式与代码高亮的脚本不在应用首屏里，第一条回答正文出现时才加载；加载完成前先按纯文本显示，完成后就地换成 Markdown 效果，已到达的文字不会丢。加载失败时一直显示纯文本，下一条回答出现时再试。

只显示终端输出、日志之类纯文本的应用，把它关掉：

```vue
<AiConfigProvider :is-dark-theme="isDark" :markdown="false">
  <AiMessageList :messages="messages" />
</AiConfigProvider>
```

关闭后：

- 回答正文与用户消息都按纯文本显示，保留换行与连续空格；`**`、`#`、反引号等符号与 HTML 标签原样显示，不解析。
- 不会请求任何 Markdown 相关脚本；`markdownSafety` 与 `allowHtml` 不再起作用（没有链接、图片与 HTML 可处理）。
- 开了 `showThink` 的 `AiDialogue` 仍然分出思考折叠框，`<think>` 标记不显示。
- 思考过程、工具调用卡片、`#part` / `#tool` 插槽不受影响。
- 可以在运行中切换，已显示的消息立即跟着变。

体积（只用 `AiConfigProvider` + `AiMessageList` 的最小应用，生产构建，含 Vue 与用到的 Element Plus；括号内为 gzip）：

| 情况                             | 首屏脚本                                  | 出现第一条回答时再加载 |
| -------------------------------- | ----------------------------------------- | ---------------------- |
| `markdown` 开启（默认）          | 约 249 kB（90 kB）                        | 约 993 kB（317 kB）    |
| `markdown` 关闭                  | 约 249 kB（90 kB）                        | 无                     |
| 0.115.0 及以前（不能关、不按需） | 约 1354 kB（455 kB），Markdown 脚本在首屏 | 无                     |

关闭后构建产物目录里仍会有 Markdown 相关文件（开关是运行时的），只是不会被请求。

### Markdown 净化（`markdownSafety`）

模型输出不可信（用户粘贴的外部内容能诱导模型写出恶意链接），回答正文默认净化。链接与图片的过滤交给 [rehype-harden](https://github.com/vercel-labs/markdown-sanitizers)（vercel-labs，MIT，为 AI 输出防提示词注入设计），本组件只补它不管的 mermaid 与 `srcset`：

| 字段                   | 类型                           | 默认          | 语义                                                                                                                                                                                                                                                                               |
| ---------------------- | ------------------------------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `enabled`              | `boolean?`                     | `true`        | 总开关；`false` 时下面各项都不做（恢复 0.103.0 及以前的行为，含 mermaid 渲染成图）                                                                                                                                                                                                 |
| `allowedLinkPrefixes`  | `string[]?`                    | `["*"]`       | 允许的 http / https 链接前缀；`"*"` 表示全部。例：`["https://docs.example.com/"]` 只放行自家文档。相对地址与 `#锚点` 按当前页同源判定                                                                                                                                              |
| `linkProtocols`        | `string[]?`                    | `[]`          | **额外**放行的链接协议（不含冒号），如 `["tel"]`。`http`、`https`、`mailto`、`irc`、`ircs`、`xmpp`、`blob` 始终放行；`javascript`、`data`、`file`、`vbscript` 始终拦截，写进来也无效                                                                                               |
| `allowedImagePrefixes` | `string[]?`                    | 只同源        | 允许自动加载的图片前缀。默认只加载与当前页同源的地址（含相对路径）与 `data:image/…`；`["*"]` 放行全部外部图片；例：`["https://cdn.example.com/images/"]` 只放行自家图床                                                                                                            |
| `linkBlockPolicy`      | `AiMarkdownSafetyBlockPolicy?` | `"text-only"` | 被拦链接的呈现：`"text-only"` 只留文字、不可点；`"indicator"` 文字后加英文 ` [blocked]`、悬停显示原地址（类名 `ai-markdown-blocked-link`）；`"remove"` 整个删掉                                                                                                                    |
| `imageBlockPolicy`     | `AiMarkdownSafetyBlockPolicy?` | `"text-only"` | 被拦图片的呈现：`"text-only"` 只留 alt 文字（无 alt 则删掉）；`"indicator"` 显示英文 `[Image blocked: alt]`（类名 `ai-markdown-blocked-image`）；`"remove"` 整个删掉。三种都不留指向原地址的链接                                                                                   |
| `renderMermaid`        | `boolean?`                     | `false`       | 是否把 ` ```mermaid ` 代码块渲染成图。默认按普通代码块显示源码（语言标签 `mermaid-source`）。底层以 mermaid `securityLevel: "loose"` 渲染、不经 DOMPurify，图里的 `click` / `href` / `link` / `$link` 与节点文字里的 HTML 都能执行脚本，本组件无法逐项清理；只在回答内容可信时打开 |

放行的链接一律在新窗口打开（`target="_blank"`、`rel="noopener noreferrer"`），地址按 URL 规范化输出（如 `https://example.com` 输出为 `https://example.com/`）。`allowedImagePrefixes` 不是 `["*"]` 时，原始 HTML `<img>` 的 `srcset` 一律去掉（rehype-harden 只判 `src`）。

前缀按「同源且地址以前缀开头」判定。前缀写得越宽，越容易被该站的开放跳转绕过：放行 `https://example.com/images/` 比放行 `https://example.com/` 安全。

各条路径由什么保护：

| 路径                                                                             | 保护                                                                                                                                                                        |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Markdown 语法写的链接（如 `javascript:` 协议）与外部图片                         | 净化（`allowedLinkPrefixes` / `linkProtocols` / `allowedImagePrefixes`），与 `allowHtml` 无关                                                                               |
| 用户点击放行的 http / https 链接                                                 | **不处理**。链接地址里可以夹带对话内容，用户点了就会发出去；默认全部 http / https 放行。需要收紧时用 `allowedLinkPrefixes` 只放行可信站点，或由应用在打开外部链接前自行确认 |
| mermaid 图里的链接与 HTML                                                        | 默认不渲染成图（`renderMermaid: false`）；打开后不受任何保护                                                                                                                |
| 原始 HTML 的 `<a>` / `<img>`（`allowHtml` 开启时）                               | 净化，同 Markdown                                                                                                                                                           |
| 原始 HTML 的 `<iframe>`、`<form>`、`<svg>` 的 `xlink:href`（`allowHtml` 开启时） | **不处理**。只有 `allowHtml: false`（不解析原始 HTML）能关掉这条路径，或由应用的内容安全策略（CSP）兜底                                                                     |

`allowHtml` 只决定原始 HTML 标签是否被解析（`false` 时 `<b>` 原样显示为文本），管不到 Markdown 自身就能写出的链接与图片，也管不到 mermaid。不信任回答内容时：保持净化默认（含 `renderMermaid: false`），并把 `allowHtml` 设为 `false`；两者各管一段，缺一不可。

```vue
<!-- 图片来自自家图床、需要电话链接、确信回答可画 mermaid 的应用 -->
<AiConfigProvider
  :is-dark-theme="isDark"
  :markdown-safety="{
    allowedImagePrefixes: ['https://cdn.example.com/images/'],
    linkProtocols: ['tel'],
    renderMermaid: true,
  }"
>
  <AiDialogue userName="u" />
</AiConfigProvider>
```

### Emits

无

### Slots

| 槽        | scope | 语义                     |
| --------- | ----- | ------------------------ |
| `default` | —     | 对话组件内容（透传渲染） |

### Expose

`defineExpose`（0.3.0 起）——供 **provider 子树外**的宿主调用（子树内仍用 `useAiExposeInject`）：

| 成员             | 签名                                                                     | 语义                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `ask`            | `(params: AiAskParams) => Promise<AiSessionBaseSimpleInfo> \| undefined` | 向**当前激活会话**发一条消息：`{ value?: string; parts?: AiMessagePart[] }`，两者至少给一个（纯 `parts` = 以用户名义发数据卡） |
| `sender`         | `() => AiSenderExpose \| undefined`                                      | 当前会话输入框（focus / blur …）                                                                                               |
| `sessionOperate` | `() => AiSessionOperateExpose \| undefined`                              | 会话级操作（`create` / `switch`，由 AiDialogueGroup 注册）                                                                     |

```vue
<AiConfigProvider ref="aiRef" :is-dark-theme="isDark">
  <AiDialogue userName="u" sseUrl="/api/chat" />
</AiConfigProvider>
```

```ts
const aiRef = ref<InstanceType<typeof AiConfigProvider>>();
// 宿主页面任意位置（无需在 provider 子树内）
aiRef.value?.ask({ value: "帮我分析这张表" });

// 以**用户名义**发一张结构化数据卡（列表页「问问助手」的终态形态）：
aiRef.value?.ask({
  parts: [{ type: "data-task-ref", data: { id: 42, name: "日结工作流" } }],
});
```

**为什么需要它**：`useAiExposeInject` 是 inject，只能在本组件**子树内**调用。而典型场景是「AI 面板在侧栏、触发按钮在主内容区」——按钮不在子树内。此前只能塞一个隐藏探针组件把 `ask` 捞出来，属每个下游各自发明一遍轮子。

## 反模式 / 注意

- **[MUST NOT] 在本组件外层再自建 provider**：本组件自身已调 `useAiExposeProvide()`，外层那个会被内层**遮蔽**——注册表恒空、`ask` 恒 undefined、两个 provider 静默共存。检测到重复自持时 `useAiExposeProvide` 会 `console.warn`（无 DEV 门控，发布产物同样可见）。子树外取 `ask` 走本组件的 `defineExpose`，[MUST NOT] 自己再 provide 一遍。
- **漏包 AiConfigProvider**：主题走默认兜底（视觉可用但脱离宿主主题）+ expose 通道缺失（`useAiExposeInject` 取到 undefined、`useSessionOperateMount` 会抛「未获取到上级注入」错误）
- **isDarkTheme 写死**：亮暗不跟随 app 切换——与 app 亮暗态同源持有
- **改 `--dc-agent-*` 变量**：走消费方覆盖（同前缀 CSS 变量），[MUST NOT] 改 theme.ts 默认真相表（发布面）

## 关联

- 主题机制：`useAiModuleTheme`（`src/hooks/theme.ts`，含 token 真相表）
- expose 通道：`useAiExposeProvide` / `useAiExposeInject` / `useAiSessionInject`（`src/hooks/expose.ts`）
- 消费方接入总览：包级 README「快速开始」
