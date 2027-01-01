# @done-coding/forge-kit-agent

Vue 3 AI 对话与智能体 UI 组件库。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合。

## 安装与使用

```bash
pnpm add @done-coding/forge-kit-agent
```

```ts
import { AiDialogue } from "@done-coding/forge-kit-agent";
import "@done-coding/forge-kit-agent/style.css";
```

## 选哪条路径：`AiDialogue` 还是 `AiMessageList` + `AiSender`

按数据归谁判断：

| 情况                                                                       | 用                                              |
| -------------------------------------------------------------------------- | ----------------------------------------------- |
| 浏览器**直连** OpenAI 兼容的 SSE 流式端点，会话与消息存在浏览器本地就行    | `AiDialogue`（自管全流程，`sseUrl` 必须显式传） |
| 会话归服务端、模型调用走自己的后端、回答整段返回（非流式）、或要接本地模拟 | 受控路径：`AiMessageList` + `AiSender`          |

- `AiDialogue` 一族没有注入非流式请求或服务端会话列表的口子；不满足第一行就走受控路径，不要硬改。
- 受控路径里消息数组由你持有：`AiSender` 提交时往数组追加用户消息，拿到回答后追加助手消息；服务端分页取历史用 `AiMessageList` 的 `loadEarlier`。
- 两条路径都**必须**包一层 `AiConfigProvider`，并把 `is-dark-theme` 绑到当前亮暗（`appStore.isDarkTheme` 或 `bridge.themeIsDark`）；不包也能渲染，但气泡颜色与阅读宽度都不对。
- 对话页的页面级组件用 `AppPage`（见 `@done-coding/forge` 随包的 `docs/page-guide.md`）。

```vue
<template>
  <AppPage>
    <AiConfigProvider :is-dark-theme="appStore.isDarkTheme">
      <AiMessageList :messages="messages" />
      <AiSender v-model="input" :loading="loading" @submit="send" />
    </AiConfigProvider>
  </AppPage>
</template>
```

要让消息区滚动、输入框固定在底部，把两者包进一个定高的弹性容器。高度取 `AppPage` 给出的内容区可用高，不要写 `100%` 或 `100vh`：

```css
.conversation {
  display: flex;
  flex-direction: column;
  height: var(--dc-page-content-viewport-height);
}
.conversation__messages {
  flex: 1;
  min-height: 0;
}
```

组件属性与事件的准确名字查本包的类型声明。移动端适配见 [移动端接入](./kit-agent-mobile-adaptation.md)。

## 接入前提（受控件与全流程件通用）

- **必须包 `AiConfigProvider`**：它按 `is-dark-theme` 注入 `--dc-agent-*` 主题变量，并提供 expose 通道。`AiMessageList`、`AiSender` 等受控件不包它也能渲染、不报错，但主题变量与气泡样式缺失（颜色、阅读宽度都不对）。
- **必须引入 `@done-coding/forge-kit-agent/style.css`**：库构建 CSS 与 JS 分离，`@done-coding/forge/style.css` **不含** kit 的样式。在应用入口与 forge 样式一并引入，顺序为先 forge、后 kit（kit 的样式只作用于自身类名，与 forge 互不覆盖）。

## 只显示纯文本时关掉 Markdown

回答正文默认按 Markdown 显示，相关脚本（解析、公式、代码高亮）在第一条回答出现时才加载，加载完之前先显示纯文本。应用只显示纯文本时，给 `AiConfigProvider` 传 `:markdown="false"`：按纯文本显示、保留换行与空格，不请求这些脚本。

## 国际化

界面文案内置中文，不配置就是中文。切成英文时，把本包的英文包并进传给 `ElConfigProvider` 的语言对象（命名空间 `dcKitAgent`）：

```ts
import elEn from "element-plus/es/locale/lang/en";
import agentEn from "@done-coding/forge-kit-agent/locale/en";

const locale = { ...elEn, ...agentEn }; // 同时用了 @done-coding/forge 的话，把它的 locale/en 也并进来
```

改词以 `@done-coding/forge-kit-agent/locale/zh-cn` 为底本覆盖对应的键，缺的词回落内置中文。开发期警告与报错保持中文。

会被存下来的文案（新会话标题、出错说明）在写入时取词，已存的记录不随语言变。底层对话组件库自带的少量文案（代码块「复制成功」、图表与 HTML 代码块页签）仍是中文。

## 消费边界

注入键按本包包名取值（0.105 起），须与 `@done-coding/forge` 同版安装。

宿主须满足以下 peer 要求：

| 包                        | 范围       |
| ------------------------- | ---------- |
| `@done-coding/forge`      | 与本包同版 |
| `@element-plus/icons-vue` | `^2.3.1`   |
| `element-plus`            | `^2.7.0`   |
| `vue`                     | `^3.4.0`   |

文档与完整 API：[使用文档](https://done-coding.github.io/forge/)。

MIT，Copyright (c) JustSoSu。完整许可见本包 LICENSE。

消息列表与气泡外壳的结构、样式和滚动规则移植自 [vue-element-plus-x](https://github.com/HeJiaYue520/Element-Plus-X) 1.3.98（MIT）。

