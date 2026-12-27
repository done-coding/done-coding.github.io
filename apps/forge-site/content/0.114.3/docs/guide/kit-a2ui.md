# @done-coding/forge-kit-a2ui

Vue 3 A2UI 智能体界面渲染器（forge 组件目录）。

智能体用 [A2UI](https://a2ui.org)（Agent-to-User Interface，Google 开源的智能体界面描述协议）发来一组 JSON 消息描述一块界面——表单、确认卡、选项、列表——本包用 forge / Element Plus 的组件渲染出来，跟随 forge 主题与亮暗；用户在界面上的操作（如点了提交）整理成动作交还给智能体。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合。

## 安装与使用

```bash
pnpm add @done-coding/forge-kit-a2ui
```

```ts
import { A2uiView, type A2uiAction } from "@done-coding/forge-kit-a2ui";
import "@done-coding/forge-kit-a2ui/style.css";
```

```vue
<A2uiView :messages="messages" :readonly="submitted" @action="onAction" />
```

- `messages`：A2UI v0.9 服务端消息数组（`createSurface` → `updateComponents` → `updateDataModel` …），按追加使用，新增的消息增量生效。
- `@action`：用户点了带动作的按钮，收到动作名、界面 id、来源组件和按绑定解析好的上下文（用户填写的值）。
- `readonly`：整块界面只读，用于「已提交」状态。

## 和对话库一起用（工具调用载体）

对话里最常见的用法是「模型调用一个工具，参数就是 A2UI 消息」——任何支持函数调用的 OpenAI 协议模型都能用：

```ts
import {
  a2uiCreateToolSpec,
  a2uiReadToolInput,
  a2uiActionToToolResult,
} from "@done-coding/forge-kit-a2ui";
import {
  useAiToolInteraction,
  type AiTool,
} from "@done-coding/forge-kit-agent";

const interaction = useAiToolInteraction();
const tools: AiTool[] = [
  { ...a2uiCreateToolSpec(), execute: interaction.execute },
];
```

```vue
<AiDialogue :tools="tools" ...>
  <template #tool="{ part }">
    <A2uiView
      v-if="part.name === 'render_ui' && part.state !== 'input-streaming'"
      :messages="a2uiReadToolInput(part.input)"
      :readonly="!interaction.isPending(part.id)"
      @action="(action) => interaction.respond(part.id, a2uiActionToToolResult(action))"
    />
  </template>
</AiDialogue>
```

- `a2uiCreateToolSpec()`：工具名、给模型看的说明（含可用组件摘要）、入参 schema，都是纯对象，本包不依赖对话库。
- `a2uiReadToolInput()`：从工具参数取出消息（对象或 JSON 字符串都行）。
- `a2uiActionToToolResult()`：把用户动作整理成回发给模型的工具结果。

服务端以数据片段原生下发 A2UI 时（A2A / AG-UI），给数据片段带上 `id`（对话库按 id 原位更新），在 `#part` 插槽里同样用 `A2uiView` 渲染。

## 能力边界

- 协议版本：**A2UI v0.9**，组件目录沿用官方 v0.9 基础目录的 id 与定义，18 个组件全部换成 forge 实现：Text、Image、Icon、Video、AudioPlayer、Row、Column、List、Card、Tabs、Modal、Divider、Button（forge `ActionBtn`）、TextField、CheckBox、ChoicePicker、Slider、DateTimeInput。
- 校验（`checks`）由官方核心库求值：未通过时按钮禁用，输入类组件在碰过之后显示提示语。
- 自定义组件：`a2uiCreateCatalog([a2uiDefineComponent(api, VueComponent)])` 覆盖内置或新增组件；把 `catalog.toJson()` 发给模型，让它知道多了哪些组件。
- 不做：Markdown 富文本（Text 按纯文本显示、保留换行）；协议 v0.8 / v1.0；渲染器向智能体上报客户端能力。

## API

| 导出                                                                                                            | 说明                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `A2uiView`                                                                                                      | 给一组消息渲染界面；属性 `messages`、`readonly`、`catalog`；事件 `action`、`error`                                                                            |
| `A2uiSurface`                                                                                                   | 渲染一块界面（官方 `SurfaceModel`），自己管处理器时用                                                                                                         |
| `A2uiNode`                                                                                                      | 渲染一个已解析节点（写自定义组件时渲染子组件用）                                                                                                              |
| `useA2uiProcessor(options)`                                                                                     | 建消息处理器：`process(messages)`、`surfaces`、`processor`；`onAction`、`onError`                                                                             |
| `a2uiForgeCatalog` / `a2uiCreateCatalog(overrides)`                                                             | 默认组件目录 / 带自定义组件的目录                                                                                                                             |
| `a2uiDefineComponent(api, component)`                                                                           | 官方组件定义 + Vue 实现 → 目录里的一项                                                                                                                        |
| `A2UI_FORGE_COMPONENTS`                                                                                         | 18 个内置组件的实现清单                                                                                                                                       |
| `A2UI_COMPONENT_PROPS`                                                                                          | 目录组件的属性声明（`node`、`view`、`setters`、`readonly`）                                                                                                   |
| `A2UI_READONLY_INJECTION_KEY`                                                                                   | 只读状态的注入键                                                                                                                                              |
| `A2UI_TOOL_NAME` / `a2uiCreateToolSpec` / `a2uiCatalogSummary` / `a2uiReadToolInput` / `a2uiActionToToolResult` | 工具调用载体辅助                                                                                                                                              |
| 类型                                                                                                            | `A2uiAction`、`A2uiMessage`、`A2uiCatalog`、`A2uiComponentImplementation`、`A2uiComponentRenderProps`、`A2uiRenderError`、`A2uiToolSpec`、`A2uiToolResult` 等 |

## 国际化

界面文案内置中文，不配置就是中文。切成英文时，把本包的英文包并进传给 `ElConfigProvider` 的语言对象（命名空间 `dcKitA2ui`）：

```ts
import elEn from "element-plus/es/locale/lang/en";
import a2uiEn from "@done-coding/forge-kit-a2ui/locale/en";

const locale = { ...elEn, ...a2uiEn }; // 同时用了 @done-coding/forge 的话，把它的 locale/en 也并进来
```

改词以 `@done-coding/forge-kit-a2ui/locale/zh-cn` 为底本覆盖对应的键，缺的词回落内置中文。开发期警告与报错保持中文。

## 消费边界

须与 `@done-coding/forge` 同版安装。宿主须满足以下 peer 要求：

| 包                        | 范围     |
| ------------------------- | -------- |
| `@done-coding/forge`      | 同版     |
| `@element-plus/icons-vue` | `^2.3.1` |
| `element-plus`            | `^2.7.0` |
| `vue`                     | `^3.4.0` |

### 依赖与许可证

协议处理用官方核心库 `@a2ui/web_core`（Apache-2.0），**精确钉在 `0.17.0`**：消息校验与处理、界面与数据模型、数据绑定与表达式、`checks` 求值都交给它，本包只写 Vue 接入层与 forge 组件目录。选它而不是直接嵌官方 Lit 渲染器（Web Components），是因为后者的组件长相不跟 forge 主题。官方基础目录用 Lit 实现，组装 forge 目录时经官方文档写明的 `withEntries` 沿用其定义，因此 `lit` 会随依赖进入消费方的包。体积参考（演示应用实测，2026-12-07）：用到本包的按需分包约 538 KB、gzip 约 145 KB，主要是官方核心库的 zod 校验规则与组件目录定义、`lit`、`@preact/signals-core`；放在按需加载的页面里，不进首屏。升级 `@a2ui/web_core` 前重跑本包单测与演示应用端到端；官方出 Vue 渲染器且能接自定义目录时再评估改用。

## 许可

MIT，Copyright (c) JustSoSu。完整许可见本包 LICENSE。

