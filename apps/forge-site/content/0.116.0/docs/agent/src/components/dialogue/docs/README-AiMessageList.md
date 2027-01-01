# AiMessageList（受控消息展示）

> 引入：`import { AiMessageList } from "@done-coding/forge-kit-agent";`（安装包 `@done-coding/forge-kit-agent`）

> 受控展示原语：消费方持有消息数组（业界 UIMessage 形态 `{id, role, parts|content}`），组件只做渲染——markdown（text part）/ 业务卡片（`data-*` part 经 `#part` 槽）。**零协议耦合、零持久化依赖**，静态数据即可用。

## 定位

- **受控路径一等公民**：消息数据由消费方持有的场景用它（配 `AiSender` 即完整受控对话原语）——平台不碰 IndexedDB / SSE，业务自管数据源
- **何时不用**：要平台自管持久化 + SSE 全流程用 `AiDialogue`（此时无需本组件）
- 内部实现（不导出）：`AiBubbleContent`（text part 渲染）/ `useCodeXSlot`（代码块头部控制）/ `normalizeParts`（消息 → parts 归一化）

## 快速上手（最小可用）

```html
<AiConfigProvider :is-dark-theme="false">
  <AiMessageList :messages="messages" />
</AiConfigProvider>
```

```ts
import type { AiMessage } from "@done-coding/forge-kit-agent";

const messages: AiMessage[] = [
  { id: "m1", role: "user", content: "你好" },
  { id: "m2", role: "assistant", content: "**你好！** 我是 forge-agent。" },
];
```

**接入前提**：外层 [MUST] 包 `AiConfigProvider`（注入 `--dc-agent-*` 主题变量；缺了不报错但样式缺失），应用入口 [MUST] 引入 `@done-coding/forge-kit-agent/style.css`（forge 主包样式不含 kit 样式），见包 README「接入前提」。

**要点**：

- 消息形态 `{ id, role: "user"|"assistant", parts | content }`：`content` = 纯文本 shorthand（等价 `parts:[{type:"text",text}]`）；`parts` 存在时以 `parts` 为准
- 文本走 markdown 渲染（含代码块复制/折叠）；用户消息为右对齐 chip、AI 消息整宽文档化
- 业务数据 part `{ type:"data-card", data: {...} }`：经 `#part` 槽渲染；缺槽时平台占位兜底（dev 控制台警告一次）
- 推理 / 工具 / 文件 part：平台默认渲染——reasoning 折叠块（思考过程）/ tool-call 状态机块（name + state + 入参/结果折叠）/ file 图片或附件块

## 能力边界 / 按需使用

- **`allowHtml`**：默认 `true`（透传 markdown 渲染器允许内联 HTML）——需要禁用内联 HTML 的安全敏感场景显式传 `false`；链接协议与外部图片的净化不归它管，见 AiConfigProvider「Markdown 净化」（默认开启）
- **`bubbleMaxWidth`**：默认 `"100%"`（AI 消息整宽）；用户消息右对齐 chip 宽度由内部 `--dc-agent-read-width` 阅读列约束，一般无需改
- **`#empty` 槽**：空列表占位（默认空白）——需要空态引导时提供
- **`normalizeParts`（工具函数）**：消息 → parts 归一化（parts 优先 / content 兜底 / 相邻 text 合并）——消费方需要自定义渲染消息前可复用

## 自动滚到底（未传 `loadEarlier` 时）

- 未传 `loadEarlier` 时消息区由内部件 `AiBubbleList` 承担：消息条数变化后，倒数第二条还在可视区就滚到底，最后一条变高（逐字输出）时继续跟到底。
- 只有一条消息时不触发自动滚动：单条长消息停在开头。
- 未声明的属性透传到内部 `AiBubbleList`：`autoScroll: false` 关掉自动滚到底；`showBackButton` / `backButtonThreshold` / `backButtonPosition` / `btnColor` / `btnIconSize` / `btnLoading` 调回底浮钮；`alwaysShowScrollbar` 常显滚动条。
- 正文从纯文本换成 Markdown 效果时高度会变：原本停在底部的继续停在底部，已往上翻看的不动。

## 加载更早消息（`loadEarlier`，可选）

服务端一次只给最近一批、往上滚再取更早的消息流用。传了 `loadEarlier` 才启用，不传时仍是`AiBubbleList` 路径，行为不变。

```html
<AiMessageList
  :messages="messages"
  :load-earlier="loadEarlier"
  :has-earlier="hasEarlier"
  style="height: 480px"
/>
```

```ts
// @/api 适配成反向游标约定 { items, hasMore, cursor? }（见 forge ListLayout 文档「取数三约定」）
const loadEarlier = async () => {
  const res = await fetchMessages({ cursor: cursor.value, limit: 20 });
  messages.value = [...res.items, ...messages.value]; // 更早的插到头部，按时间正序
  hasEarlier.value = res.hasMore;
  cursor.value = res.cursor;
};
```

- 滚动由 forge-data 的 `InfiniteListView`（`direction="backward"`）承担：滚到顶调 `loadEarlier`，头部插入后画面停在正在看的那一条；首批数据到达时滚到底。
- `loadEarlier` 返回的 Promise 进行中不重复调用；reject 时顶部显示「加载失败，点击重试」，点击再调一次；`hasEarlier=false` 后不再调用，顶部显示「没有更早的消息了」。
- 对话语义留在本组件：用户停在底部附近（80px 内）时，新消息追加或最后一条逐字输出变长都自动跟到底；用户已往上翻看时不打断。
- 组件需要确定的高度（父容器给高或 `style` 给高），内部自身滚动。
- 依赖：本能力经 `@done-coding/forge` 聚合入口取 `InfiniteListView`，`@done-coding/forge` 为本包必装 peer（0.103.0 起）。

## API

> ⚠️ API 以 types.ts（`AiMessage` 等）与组件源码为真相源；与文档冲突时以源码为准。

### Props

| name             | type                     | 默认     | 语义                                             |
| ---------------- | ------------------------ | -------- | ------------------------------------------------ | ----------- |
| `messages`       | `AiMessage[]`（必填）    | —        | 受控消息列表（`{id,role,parts                    | content}`） |
| `allowHtml`      | `boolean?`               | `true`   | markdown 允许内联 HTML（透传 AiBubbleContent）   |
| `bubbleMaxWidth` | `string?`                | `"100%"` | 消息最大宽度                                     |
| `loadEarlier`    | `() => Promise<unknown>` | —        | 加载更早消息；传了才启用反向加载（见上节）       |
| `hasEarlier`     | `boolean?`               | `true`   | 是否还有更早的；`false` 后不再调用 `loadEarlier` |

### Emits

无

### Slots

| 槽       | scope                                      | 语义                                                                  |
| -------- | ------------------------------------------ | --------------------------------------------------------------------- |
| `#part`  | `{ part: AiDataPart, message: AiMessage }` | 业务 `data-*` part 渲染口；缺省平台占位兜底                           |
| `#tool`  | `{ part: AiToolPart, message: AiMessage }` | `tool-call` part 渲染口（工具结果卡片、人在环表单）；缺省平台状态机块 |
| `#empty` | —                                          | 空列表态                                                              |

### Expose

`scrollToEnd()`：滚到最新一条（仅启用 `loadEarlier` 时可用；未启用时为空操作）。

## 反模式 / 注意

- **data part 无 #part 槽**：平台只占位不渲染（`[unsupported part: data-xxx]`）——业务卡片必须配 `#part` 槽
- **相邻 text part**：`normalizeParts` 会合并相邻 text part（避免多 markdown 块割裂）——传 parts 时相邻 text 无需自行合并
- **改 message 数组**：消息为受控 prop，增删改由消费方持有并更新——组件内部无可变状态
- **`parts` 与 `content` 同传**：以 `parts` 为准、`content` 忽略（优先级契约）

## 关联

- 受控输入配对：`AiSender`（v-model + @submit）
- 全流程对照：`AiDialogue`
- 消息结构：`AiMessage` / `AiMessagePart`（text/reasoning/tool-call/file/data-\*）/ `normalizeParts`（types.ts 真相源）；协议契约见包级 README「协议契约」节
