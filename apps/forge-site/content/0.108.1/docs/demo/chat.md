# 对话创作

多会话 AI 写作台（`/chat`）。主区是 forge-kit-agent 的多会话对话：会话列表折叠在操作条里，新会话给出快捷问题，回答流式输出；会话与消息由 kit 存在浏览器的 IndexedDB，按登录用户分库。模型端点走 `@/api/llm`（演示环境由模拟后端按 OpenAI 协议回复）。右栏列出图片素材，点图片或从全局弹窗 `assetPicker` 挑选，加入「引用素材」。

- 页面级组件选 `AppPage`：对话区既不是列表也不是单条详情。
- `AiConfigProvider` 按应用亮暗注入 kit 主题变量；kit 样式在应用入口（`src/shells/admin.ts`）统一引入。
- 右栏是空间 `AssetRail`：窄栏 `ListLayout` 用 `#right` 给的 `listLayoutRecommended`（卡片视图 + 最简分页）。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 94 | 40.5% | `config.tsx`、`page.route.ts`、`spaces/asset-rail/config.tsx` |
| 页面文件 | 0 | 0.0% | — |
| 粘合 | 0 | 0.0% | — |
| 手写 | 138 | 59.5% | `Index.vue`（35）、`spaces/asset-rail/AssetRail.vue`（103） |
| 合计 | 232 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `Index.vue`：手写 35 行；判据：原生元素、样式。做什么：多会话对话与流式输出（forge-kit）；对话区与右栏的页面布局样式（手写）
- `spaces/asset-rail/AssetRail.vue`：手写 103 行；判据：原生元素、插值、v-for、样式。做什么：右栏素材卡片与窄栏推荐接线（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 多会话对话与流式输出 | forge-kit | `Index.vue`、`config.tsx` |
| 右栏引用素材（窄栏列表） | forge 配置与插槽 | `spaces/asset-rail/config.tsx` |
| 右栏素材卡片与窄栏推荐接线 | 手写 | `spaces/asset-rail/AssetRail.vue` |
| 对话区与右栏的页面布局样式 | 手写 | `Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered` 关、`fullViewport`、`rightWidth`）
├─ 默认槽：`AiConfigProvider`（`isDarkTheme`）
│  └─ `AiDialogueGroup`（`userName`、`sseUrl`、`sseBody`、`swiftAsk`；内含 `AiDialogue` 与输入框）
└─ 右栏：`#right`（`listLayoutRecommended`）
   └─ 空间 `AssetRail`：`ListLayout`
      ├─ `listProps`（`materialList`、`staticQuery` 只取图片、`tableMainProps`）
      ├─ `#header`：已引用清单 `ElTag` + `ActionBtn` → `openPicker` → 全局弹窗 `assetPicker`
      └─ `#custom-view-item`：图片卡片，点击 `pick` 加入引用
```
