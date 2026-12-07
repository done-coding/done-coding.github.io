# AI 在对话里给出表单

「其他形态」组的第三页（`/other/a2ui`）：说「我要申请退款」，AI 在对话里给出一张申请表（订单号必填、退款原因、金额、补充说明）；提交后表单变为只读，AI 再给出一张确认卡；点「确认退款」AI 告知办理结果，点「再想想」AI 知道用户没同意。每块界面下面可展开看它的 A2UI 消息原文——界面由 AI 用 A2UI（Google 开源的智能体界面描述协议）描述，前端用 forge 组件渲染、跟随主题。回复为模拟（说明写在页面登记的 `mock` 里）：模拟后端（MSW）按固定剧本在合适的轮次调用界面渲染工具，不是模型生成；会话记录由 kit 存在浏览器本地（IndexedDB）。

- 页面级组件选 `AppPage`（对话类页面，铺满视口）；对话用 agent kit 的 `AiDialogue`，高度取 AppPage 的内容视口高变量。
- 载体是工具调用：`@/components/business/a2ui-chat` 的 `useA2uiChat` 登记一个界面渲染工具（`@done-coding/forge-kit-a2ui` 的 `a2uiCreateToolSpec`，参数即 A2UI 消息），执行体用 agent kit 的 `useAiToolInteraction` 挂起等用户；`#tool` 插槽里 `A2uiChatToolPart` 用 kit-a2ui 的 `A2uiView` 渲染，用户点按钮后动作整理成工具结果回发（`a2uiActionToToolResult`），模型接着回答。
- 校验（订单号必填）写在 A2UI 消息的 `checks` 里，由 A2UI 官方核心库求值：未通过时按钮禁用，输入框碰过后提示。
- 模拟模型的剧本在 `src/api/mock/refund-a2ui.ts`，与访客聊天窗（`visitor.html`）的模拟接口共用；接真实模型时换 `ASSISTANT_SSE_URL`，模型按工具说明自己写 A2UI 消息，页面配置不动。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 57 | 76.0% | `config.tsx`、`page.route.ts` |
| 页面文件 | 18 | 24.0% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 75 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 对话页容器：AI 在对话里给出表单（流式对话、会话存本地、工具调用的渲染口） | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`fullViewport`、`contentCentered` 关）
└─ 默认槽：`AiConfigProvider` → `AiDialogue`（`dialogue`：`ASSISTANT_SSE_URL`、`dbNamespace`、`swiftAsk`、`tools` = 界面渲染工具）
   └─ `#tool`：`A2uiChatToolPart`（`@/components/business/a2ui-chat`：用 kit-a2ui 的 A2uiView 渲染 A2UI 消息、等用户时可操作、可展开原文；`toolPartProps` 接人在环挂起句柄的状态与回发）
```
