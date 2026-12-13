# A2UI：智能体给出的界面

`@done-coding/forge-kit-a2ui` 渲染智能体用 [A2UI](https://a2ui.org) 描述的界面。A2UI 是 Google 开源的智能体界面描述协议：智能体发来一组 JSON 消息，描述一张表单、一张确认卡或一组选项；本包用 forge 与 Element Plus 的组件把它渲染出来，跟随应用主题与明暗，并把用户在界面上的操作交还给智能体。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合，须与 `@done-coding/forge` 同版安装。

## 安装

```bash
pnpm add @done-coding/forge-kit-a2ui
```

```ts
import { A2uiView, type A2uiAction } from "@done-coding/forge-kit-a2ui";
import "@done-coding/forge-kit-a2ui/style.css";
```

消费项目需安装 `@done-coding/forge`、Vue、Element Plus 与 Element Plus Icons 等 peer dependencies。

## 渲染一组消息

```vue
<A2uiView :messages="messages" :readonly="submitted" @action="onAction" />
```

- `messages`：A2UI v0.9 服务端消息数组（`createSurface`、`updateComponents`、`updateDataModel` 等），按追加使用，新增的消息增量生效。
- `@action`：用户点了带动作的按钮时触发，带动作名、界面 id、来源组件，以及按数据绑定解析好的上下文（用户填写的值）。
- `readonly`：整块界面只读，用于「已提交」状态。

## 放进对话里

对话里最常见的用法是让模型调用一个工具，工具参数就是 A2UI 消息。支持函数调用的 OpenAI 协议模型都能这样用。下面的例子配合 `@done-coding/forge-kit-agent`：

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
<AiDialogue :tools="tools">
  <template #tool="{ part }">
    <A2uiView
      v-if="part.name === 'render_ui' && part.state !== 'input-streaming'"
      :messages="a2uiReadToolInput(part.input)"
      :readonly="!interaction.isPending(part.id)"
      @action="
        (action) => interaction.respond(part.id, a2uiActionToToolResult(action))
      "
    />
  </template>
</AiDialogue>
```

- `a2uiCreateToolSpec()` 给出工具名、给模型看的说明（含可用组件摘要）和入参 schema，都是纯对象；本包不依赖对话库。
- `a2uiReadToolInput()` 从工具参数里取出消息，对象或 JSON 字符串都可以。
- `a2uiActionToToolResult()` 把用户动作整理成回发给模型的工具结果。
- `useAiToolInteraction()` 让工具执行挂起，等用户在界面上提交或拒绝后再把结果交回模型。

服务端以数据片段直接下发 A2UI 时，给数据片段带上 `id`（对话库按 id 原位更新），在 `#part` 插槽里同样用 `A2uiView` 渲染。

## 能力边界

- 协议版本为 A2UI v0.9。组件目录沿用官方 v0.9 基础目录的 id 与定义，18 个组件都换成 forge 实现：Text、Image、Icon、Video、AudioPlayer、Row、Column、List、Card、Tabs、Modal、Divider、Button、TextField、CheckBox、ChoicePicker、Slider、DateTimeInput。
- 校验（`checks`）由官方核心库求值：未通过时按钮禁用，输入类组件在用户碰过之后显示提示语。
- 自定义组件：用 `a2uiCreateCatalog([a2uiDefineComponent(api, VueComponent)])` 覆盖内置组件或新增组件，再把 `catalog.toJson()` 发给模型，让它知道多了哪些组件。
- 不做的事：Markdown 富文本（Text 按纯文本显示、保留换行）；协议 v0.8 与 v1.0；向智能体上报客户端能力。

## 主要导出

| 导出                                                | 说明                                                                               |
| --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `A2uiView`                                          | 给一组消息渲染界面；属性 `messages`、`readonly`、`catalog`，事件 `action`、`error` |
| `A2uiSurface`                                       | 渲染一块界面，自己管理消息处理器时使用                                             |
| `A2uiNode`                                          | 渲染一个已解析的节点，写自定义组件时用来渲染子组件                                 |
| `useA2uiProcessor(options)`                         | 建消息处理器，返回 `process(messages)`、`surfaces`、`processor`                    |
| `a2uiForgeCatalog` / `a2uiCreateCatalog(overrides)` | 默认组件目录 / 带自定义组件的目录                                                  |
| `a2uiDefineComponent(api, component)`               | 把官方组件定义和 Vue 实现组成目录里的一项                                          |
| `A2UI_TOOL_NAME` 与 `a2ui*Tool*` 系列               | 工具调用方式的辅助函数                                                             |

## 依赖说明

协议处理使用官方核心库 `@a2ui/web_core`（Apache-2.0），版本精确固定。消息校验与处理、数据模型、数据绑定和 `checks` 求值都由它完成，本包只写 Vue 接入层与 forge 组件目录。官方核心库及其依赖体积较大，建议把用到本包的页面按需加载，不放进首屏。
