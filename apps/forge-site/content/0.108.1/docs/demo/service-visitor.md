# 访客端聊天窗

访客端聊天窗的后台预览（`/service/visitor`）。访客挂件本身是独立页面入口 `visitor.html`：空白外壳、不进后台布局、不需要登录，用 agent kit 的 `AiDialogue` 自管会话与流式回复；回复端点由浏览器里的模拟后端按 OpenAI 协议逐段返回固定话术，页面上标明「回复为模拟」，没有真实坐席接入。本页用 iframe 按手机宽度嵌入它，另给一个新窗口打开的入口。

- 页面级组件选 `AppPage`：预览框既不是列表也不是单条详情。
- 访客端入口的代码在 `src/visitor/`（入口 `main.ts` 只装访客端自己的模拟处理器，不引用 `@/config`、`@/store`、`@/router` 与登录页），构建入口在 `vite.config.ts` 的 `build.rollupOptions.input`。
- 在「处理一次访客咨询」路径的第 3 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 36 | 36.0% | `config.tsx`、`page.route.ts` |
| 页面文件 | 17 | 17.0% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 47 | 47.0% | `components/PhonePreview.vue`（47） |
| 合计 | 100 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/PhonePreview.vue`：手写 47 行；判据：原生元素、样式。做什么：手机宽度的 iframe 预览框（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 预览页容器与新窗口打开 | forge 配置与插槽 | `config.tsx`、`Index.vue` |
| 手机宽度的 iframe 预览框 | 手写 | `components/PhonePreview.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered`、`contentMaxWidth`）
├─ `#top`：`PathSteps`（路径步骤条）
└─ 默认槽：`PhonePreview`（components：说明文字 + iframe 按手机宽度嵌入 `visitorUrl`）
   └─ 默认槽：`ActionBtnGroup`（`actions`：新窗口打开 → `visitorUrl`）
```
