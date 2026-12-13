# 知识库问答

「我要做类似的产品」入口下的「回答带引用来源的问题」（`/knowledge/qa`）。agent kit 的单会话对话：进门先以用户名义问一个示例问题，不做任何操作也能看到一次完整回答；回答流式输出，正文带 [1][2] 标号，末尾是引用卡片（文档名与段落序号、命中片段），点卡片打开切片查看页并选中那一段。回答为模拟（说明写在页面登记的 `mock` 里，顶栏「模拟数据」标记点开可见）：后端是浏览器里的模拟后端（MSW），按关键词从知识库取几条切片、把片段拼成固定格式的回答，不是检索增强生成，也不调用任何模型；会话记录由 kit 存在浏览器本地（IndexedDB）。

- 页面级组件选 `AppPage`（对话类页面，铺满视口）；对话直接用 kit 的 `AiDialogue`，高度取 AppPage 的内容视口高变量，经属性透传到它的根节点。
- 引用来源：后端把引用挂在最后一个正文帧的自定义字段 `x_citations` 上，`config.tsx` 的帧转换器把它转成 `data-citations` 片段，对话的 `#part` 插槽交给 `components/QaCitations.vue` 渲染成卡片。kit 没有引用来源组件（需求池 2s95wc 第 12 条），卡片手写；带数据片段的消息写本地会话库失败的问题已在本批修掉（第 11 条）。
- 示例问题经 `AiConfigProvider` 的 expose `ask` 发出：会话登记进 provider 后才可用，进门时最多等 2 秒。
- 会话库用单独的 `dbNamespace`，不混进「对话创作」的会话列表。
- 在「回答带引用来源的问题」路径的第 1 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 109 | 30.4% | `config.tsx`、`page.route.ts` |
| 页面文件 | 44 | 12.3% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 205 | 57.3% | `components/QaCitations.vue`（92）、`components/QaSources.vue`（113） |
| 合计 | 358 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/QaCitations.vue`：手写 92 行；判据：原生元素、插值、v-for、样式。做什么：引用卡片：标号、文档与段落、命中片段，点卡片去切片页定位到那一段（kit 没有引用来源组件）（手写）
- `components/QaSources.vue`：手写 113 行；判据：原生元素、插值、v-for、样式、脚本逻辑。做什么：右栏「本次对话的引用来源」：把各次回答引用过的切片按文档归组，点一条去切片页定位（带右栏的风格才出现）（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 单会话对话与流式回答（独立会话库），进门先以用户名义问一个示例问题；回答为模拟，说明写在页面登记里 | forge-kit | `Index.vue`、`config.tsx`、`page.route.ts` |
| 引用来源：帧转换器把回答帧上的引用字段转成 data-citations 片段，经对话的 #part 插槽交给引用卡片 | forge-kit | `config.tsx`、`Index.vue` |
| 引用卡片：标号、文档与段落、命中片段，点卡片去切片页定位到那一段（kit 没有引用来源组件） | 手写 | `components/QaCitations.vue` |
| 右栏「本次对话的引用来源」：把各次回答引用过的切片按文档归组，点一条去切片页定位（带右栏的风格才出现） | 手写 | `components/QaSources.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`fullViewport`、`contentCentered` 关）
├─ `#top`：`PathSteps`（路径步骤条）
└─ 默认槽：`AiConfigProvider`（`providerRef`：进门以用户名义问示例问题）→ `AiDialogue`（`dialogue`：`KNOWLEDGE_QA_SSE_URL`、`dbNamespace`、`swiftAsk`、`sseConverter` 把 `x_citations` 转成 `data-citations` 片段）
   └─ `#part`：`QaCitations`（components：引用卡片，`openCitation` 去切片页）
```
