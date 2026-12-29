# 演示应用构成（程序量出）

> 本文件由 `pnpm demo:measure --write` 生成，勿手改；`pnpm demo:measure --check`（全量检查里的 `scripts/__tests__/demo-measure.test.mjs`）在数字与命令输出不一致时失败。

## 口径

- **行数** = 有效行：非空、且不是纯注释的行（`//` 开头、`/* … */`、`<!-- … -->`）。每一行归且只归一类。
- **量哪些目录**：`src/pages/<页>`（跳过模板公共页 `common`、首页跳转 `home`）与 `src/modals`（全局弹窗），只量 `.vue`、`.ts`、`.tsx`；`README.md`、测试文件（`*.spec.ts`、`*.test.ts`）与界面文案（`locale.ts`、`locale.en.ts`）不算。外壳（`App.vue`、`config/`、`router/` 等模板自带部分）与接口、模拟后端不在页面里，不计入。
- **按内容判，不看目录名**：同样性质的代码放在 `spaces/`、`components/` 还是页面根下，归类相同。
- **配置**：文件名是 `config.ts` / `config.tsx`、`page.route.ts`，以及 `src/modals` 根目录的登记文件 `index.ts`、`types.d.ts`；其余非组件的 `.ts` / `.tsx` 若没有逻辑记号、也没接第三方（只声明常量、调用工厂，如插件配置），也算配置。配置里的列渲染函数等按配置计。
- **页面文件**：只做「选容器、引配置、摆插槽、转交参数」的 `.vue`。判据（命令逐条执行）：模板里没有原生元素（小写且不含连字符的标签；Vue 内置的 `template`、`slot`、`component` 等除外）、没有 `{{ }}` 插值（插值里只用 `t` 函数取界面文案的除外，它取代的是写死的字）、没有 `v-for`；没有 `<style>`；脚本里没有逻辑记号（`computed(`、`watch(`、`watchEffect(`、`function `、`=> {`、`if (`、`for (`、`.map(`、`.filter(`、`onMounted(`、`onBeforeUnmount(`）；也没有引第三方库。
- **手写**：含展示逻辑或样式的代码。`<style>` 里的行一律算手写；不满足页面文件判据的 `.vue`，除粘合行外都算手写；有逻辑记号的非配置 `.ts` / `.tsx` 算手写。
- **粘合**：接入第三方库所写的适配代码。第三方 = 演示应用依赖里除 forge 家族与它的底座（`vue`、`vue-router`、`pinia`、`element-plus`、`@element-plus/icons-vue`、`lodash`、`lodash-es`、`axios`）之外的包。引了第三方库、且模板里没有原生元素、插值、`v-for` 的文件是适配文件，样式之外整份算粘合；其他引了第三方库的文件，第三方的导入行、引用第三方标识符的脚本行、第三方组件标签所在的行算粘合。**第三方库自身的代码不计行**，只在「第三方」一栏列出库名。
- **承接**：`apps/demo-studio/features.json` 每项功能标一个承接类别并指到实现文件，命令核对：forge 配置与插槽 = 从 `@done-coding/forge` 导入且所指文件没有手写或粘合行；forge 插件、forge-kit = 导入对应包；第三方成熟库 = 导入演示应用依赖里的那个库且有粘合行；手写 = 所指文件都有手写行。有手写或粘合行的文件都须被某项功能认领。

## 每页构成

<!-- demo-measure:overview:start -->
| 分组 | 页面 | 配置 | 页面文件 | 粘合 | 手写 | 合计 | 第三方（不计行） | 手写与粘合的文件 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| 橱窗导览 | 首页 | 116（32.9%） | 15（4.2%） | 0（0.0%） | 222（62.9%） | 353 | — | `HomeEntries.vue` |
| 橱窗导览 | 一页配置换来了什么 | 155（39.2%） | 0（0.0%） | 0（0.0%） | 240（60.8%） | 395 | — | `CaseBehaviors.vue`、`CaseSource.vue`、`Index.vue` |
| 橱窗导览 | 改一处要动几行 | 117（33.5%） | 0（0.0%） | 49（14.0%） | 183（52.4%） | 349 | diff | `CostScenario.vue`、`cost-diff.ts`、`Index.vue` |
| 橱窗导览 | 靠什么保证可靠 | 113（47.7%） | 15（6.3%） | 0（0.0%） | 109（46.0%） | 237 | — | `EvidenceList.vue` |
| 橱窗导览 | 接你自己的后端 | 188（39.0%） | 0（0.0%） | 0（0.0%） | 294（61.0%） | 482 | — | `BackendFlow.vue`、`BackendSteps.vue`、`ContractSample.vue`、`Index.vue` |
| 橱窗导览 | 全部页面 | 86（42.8%） | 12（6.0%） | 0（0.0%） | 103（51.2%） | 201 | — | `PageIndexGroups.vue` |
| 橱窗导览 | 换主题连导航都能换 | 80（13.3%） | 0（0.0%） | 0（0.0%） | 522（86.7%） | 602 | — | `ThemeCard.vue`、`ThemeColorRow.vue`、`ThemeCustomizer.vue`、`Index.vue`、`theme-customize.ts` |
| 内容生产 | 工作台 | 161（42.7%） | 11（2.9%） | 72（19.1%） | 133（35.3%） | 377 | echarts、vue-echarts | `StatCards.vue`、`trend-chart-option.ts`、`TrendChart.vue`、`Index.vue` |
| 内容生产 | 稿件 | 241（71.1%） | 30（8.8%） | 11（3.2%） | 57（16.8%） | 339 | md-editor-v3 | `DraftPreview.vue` |
| 内容生产 | 素材库 | 181（57.3%） | 50（15.8%） | 0（0.0%） | 85（26.9%） | 316 | — | `MaterialCard.vue` |
| 内容生产 | 生成任务 | 222（61.2%） | 46（12.7%） | 8（2.2%） | 87（24.0%） | 363 | md-editor-v3 | `TaskOutputs.vue`、`TaskParams.vue` |
| 内容生产 | 对话创作 | 98（41.2%） | 0（0.0%） | 0（0.0%） | 140（58.8%） | 238 | — | `Index.vue`、`AssetRail.vue` |
| 内容生产 | 编辑稿件 | 207（68.8%） | 0（0.0%） | 31（10.3%） | 63（20.9%） | 301 | md-editor-v3 | `MarkdownField.vue`、`Index.vue`、`DraftForm.vue` |
| 流程编排 | 流程编排 | 267（89.9%） | 30（10.1%） | 0（0.0%） | 0（0.0%） | 297 | — | — |
| 流程编排 | 流程模板 | 129（72.5%） | 21（11.8%） | 0（0.0%） | 28（15.7%） | 178 | — | `TemplateLastRun.vue` |
| 流程编排 | 运行记录 | 253（85.8%） | 42（14.2%） | 0（0.0%） | 0（0.0%） | 295 | — | — |
| 流程编排 | 流程调试 | 249（79.8%） | 63（20.2%） | 0（0.0%） | 0（0.0%） | 312 | — | — |
| 智能客服 | 坐席工作台 | 459（59.8%） | 88（11.5%） | 0（0.0%） | 220（28.7%） | 767 | — | `DeskConversation.vue`、`DeskVisitor.vue` |
| 智能客服 | 会话记录 | 280（69.1%） | 37（9.1%） | 0（0.0%） | 88（21.7%） | 405 | — | `RecordReplay.vue` |
| 智能客服 | 访客端聊天窗 | 44（40.0%） | 17（15.5%） | 0（0.0%） | 49（44.5%） | 110 | — | `PhonePreview.vue` |
| 知识库问答 | 文档管理 | 330（63.2%） | 48（9.2%） | 0（0.0%） | 144（27.6%） | 522 | — | `DocStats.vue` |
| 知识库问答 | 知识库问答 | 109（30.4%） | 44（12.3%） | 0（0.0%） | 205（57.3%） | 358 | — | `QaCitations.vue`、`QaSources.vue` |
| 知识库问答 | 切片查看 | 236（67.2%） | 61（17.4%） | 10（2.8%） | 44（12.5%） | 351 | md-editor-v3 | `ChunkPreview.vue` |
| 知识库问答 | 检索测试 | 118（86.8%） | 18（13.2%） | 0（0.0%） | 0（0.0%） | 136 | — | — |
| 运营与配置 | 用量与成本 | 99（24.4%） | 39（9.6%） | 201（49.5%） | 67（16.5%） | 406 | echarts、vue-echarts | `usage-chart-option.ts`、`UsageBoard.vue`、`UsageChart.vue`、`UsageSummary.vue` |
| 运营与配置 | 提示词管理 | 294（51.9%） | 92（16.3%） | 43（7.6%） | 137（24.2%） | 566 | diff | `PromptCurrent.vue`、`prompt-diff.ts`、`PromptDiff.vue` |
| 运营与配置 | 模型配置 | 155（80.7%） | 37（19.3%） | 0（0.0%） | 0（0.0%） | 192 | — | — |
| 运营与配置 | 团队成员 | 206（88.4%） | 27（11.6%） | 0（0.0%） | 0（0.0%） | 233 | — | — |
| 运营与配置 | 个人设置 | 88（72.7%） | 33（27.3%） | 0（0.0%） | 0（0.0%） | 121 | — | — |
| 运营与配置 | 能力开关说明 | 75（90.4%） | 8（9.6%） | 0（0.0%） | 0（0.0%） | 83 | — | — |
| 其他形态 | 富文本编辑 | 133（51.8%） | 33（12.8%） | 61（23.7%） | 30（11.7%） | 257 | @tiptap/starter-kit、@tiptap/vue-3 | `RichTextField.vue` |
| 其他形态 | 语音客服示意 | 144（31.2%） | 18（3.9%） | 0（0.0%） | 300（64.9%） | 462 | — | `voice-frame.ts`、`VoiceCaptions.vue`、`VoiceIntents.vue`、`VoiceWave.vue` |
| 其他形态 | AI 在对话里给出表单 | 59（76.6%） | 18（23.4%） | 0（0.0%） | 0（0.0%） | 77 | — | — |
| 全局 | 全局弹窗 | 168（49.0%） | 17（5.0%） | 0（0.0%） | 158（46.1%） | 343 | — | `AssetPickerModal.vue`、`LoginModal.vue` |
| 内容生产小计 | 6 页 | 1110（57.4%） | 137（7.1%） | 122（6.3%） | 565（29.2%） | 1934 | | |
| 流程编排小计 | 4 页 | 898（83.0%） | 156（14.4%） | 0（0.0%） | 28（2.6%） | 1082 | | |
| 智能客服小计 | 3 页 | 783（61.1%） | 142（11.1%） | 0（0.0%） | 357（27.8%） | 1282 | | |
| 知识库问答小计 | 4 页 | 793（58.0%） | 171（12.5%） | 10（0.7%） | 393（28.7%） | 1367 | | |
| 运营与配置小计 | 6 页 | 917（57.3%） | 236（14.7%） | 244（15.2%） | 204（12.7%） | 1601 | | |
| 其他形态小计 | 3 页 | 336（42.2%） | 69（8.7%） | 61（7.7%） | 330（41.5%） | 796 | | |
| 合计 | | 5860（53.2%） | 970（8.8%） | 486（4.4%） | 3708（33.6%） | 11024 | | |

共 150 项功能：forge 配置与插槽 68、forge 插件 4、forge-kit 14、第三方成熟库 10、手写 54。
<!-- demo-measure:overview:end -->

## 外壳能力开关：接入要写多少代码

清单里范围为「外壳」的功能（作用于所有页面），按同一套口径逐文件计行；一个文件被多项共用时（如 `App.vue`）整份计入每一项。

| # | 能力 | 承接 | 配置 | 页面文件 | 粘合 | 手写 | 合计 | 文件 |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 21 | 应用外框：侧栏菜单、顶栏、面包屑、路由守卫 | forge 配置与插槽 | 29 | 0 | 0 | 106 | 135 | `App.vue`、`router/index.ts` |
| 22 | 菜单徽标：新功能标记与排队中的访客数 | forge 配置与插槽 | 18 | 0 | 0 | 106 | 124 | `config/tour-plugin.ts`、`App.vue` |
| 23 | 主题风格与亮暗切换 | forge 插件 | 36 | 0 | 0 | 0 | 36 | `config/theme-plugin.ts` |
| 24 | 新功能导览 | forge 插件 | 18 | 0 | 0 | 106 | 124 | `config/tour-plugin.ts`、`App.vue` |
| 25 | 事件观察面板（菜单点击、弹窗开合、按钮点击） | forge 插件 | 0 | 0 | 0 | 106 | 106 | `App.vue` |
| 26 | 能力开关组容器：身份开关单独露出，其余收进「能力演示」下拉，窄屏只留图标 | 手写 | 5 | 0 | 0 | 210 | 215 | `components/business/capability/CapabilityBar.vue`、`components/business/capability/index.ts`、`App.vue` |
| 27 | 身份切换：管理员 / 坐席 / 只读，换权限码后菜单、路由、按钮随之变化，无权页按守卫转无权限页 | 手写 | 0 | 0 | 0 | 139 | 139 | `components/business/capability/capability-identity.ts`、`components/business/capability/CapabilityIdentity.vue` |
| 32 | 窄屏预览：iframe 按 390 / 768 真实视口加载当前页面 | 手写 | 0 | 0 | 0 | 102 | 102 | `components/business/capability/capability-viewport.ts`、`components/business/capability/CapabilityViewportPreview.vue` |
| 33 | 重放引导：开关组里重新播放新功能导览 | forge 插件 | 18 | 0 | 0 | 104 | 122 | `components/business/capability/CapabilityBar.vue`、`config/tour-plugin.ts` |
| 34 | 埋点面板开关：EventInspector 显示 / 隐藏，偏好存本机 | 手写 | 0 | 0 | 0 | 134 | 134 | `components/business/capability/capability-inspector.ts`、`App.vue` |
| 94 | 访客端聊天窗独立入口（visitor.html）：不登录、不进后台布局，对话与流式回复由 agent kit 承接（回复为模拟）；访客要退款时对话里出 A2UI 申请表与确认卡 | forge-kit | 0 | 0 | 0 | 132 | 132 | `visitor/App.vue`、`visitor/main.ts` |
| 95 | 侧栏只列首页、三段入口与全部页面：页面登记写 entry 即挂到入口下，只写 group 的页不进侧栏、从索引进 | forge 配置与插槽 | 0 | 0 | 0 | 265 | 265 | `page-entries.ts`、`page-registry.ts`、`page-routes.ts` |
| 96 | 路径步骤条：三条路径上的页面在顶部标出要完成的事、走到第几步与下一步 | 手写 | 1 | 0 | 0 | 251 | 252 | `page-paths.ts`、`components/business/path/PathSteps.vue`、`components/business/path/index.ts` |
| 97 | 「模拟数据」小标记：顶栏常驻，点开看本页数据怎么模拟的（页面登记的 mock）与接后端的入口 | 手写 | 0 | 0 | 0 | 177 | 177 | `components/business/page-info/PageMockBadge.vue`、`App.vue` |
| 98 | 本页构成面板：顶栏「构成」打开抽屉，四类行数、手写与粘合的文件各做什么、功能由谁承接（数据来自量度命令） | 手写 | 3 | 0 | 0 | 319 | 322 | `components/business/page-info/PageComposition.vue`、`components/business/page-info/index.ts`、`App.vue` |
| 99 | 组内页的位置提示：六组页面不进侧栏，进到这些页时顶栏品牌名旁显示「全部页面 › 组名」，点「全部页面」回索引 | 手写 | 0 | 0 | 0 | 158 | 158 | `components/business/page-info/PageIndexTrail.vue`、`App.vue` |
| 100 | 应用右栏：页面把一块上下文登记进带右栏外壳的右栏（三联、座舱系等），其余风格留在页面里，不两处重复 | forge 配置与插槽 | 2 | 0 | 0 | 174 | 176 | `components/business/page-aside/use-page-aside.ts`、`components/business/page-aside/PageAsideHost.vue`、`components/business/page-aside/index.ts`、`App.vue` |
| 148 | A2UI 界面渲染：智能体用 A2UI 描述的申请表与确认卡用 forge 组件渲染、跟随主题，校验由协议的 checks 求值 | forge-kit | 0 | 0 | 0 | 66 | 66 | `components/business/a2ui-chat/A2uiChatToolPart.vue` |
| 149 | 界面渲染工具登记与人在环回发：工具定义取 kit-a2ui，执行体挂起等用户，动作整理成工具结果回发 | forge-kit | 2 | 0 | 0 | 18 | 20 | `components/business/a2ui-chat/use-a2ui-chat.ts`、`components/business/a2ui-chat/index.ts` |
| 150 | 界面块的展示外框：只读与中止提示、可展开的 A2UI 原文（访客端不显示） | 手写 | 0 | 0 | 0 | 66 | 66 | `components/business/a2ui-chat/A2uiChatToolPart.vue` |

## 功能由谁承接

| # | 范围 | 功能 | 承接 | 实现文件 |
| ---: | --- | --- | --- | --- |
| 1 | 首页 | 首页容器：三段入口（第几步、给谁看、进去看到什么）与各入口下的条目接线（入口定义、三条路径、索引页链接） | forge 配置与插槽 | `pages/showcase-home/config.tsx`、`pages/showcase-home/Index.vue` |
| 2 | 首页 | 入口卡片：标题、给谁看、一句话，下面逐项可点（路径标出步数） | 手写 | `pages/showcase-home/components/HomeEntries.vue` |
| 3 | 全部页面 | 全部页面容器：六组页面一个不少，页面名与顺序取自量度数据，标出路径上的页 | forge 配置与插槽 | `pages/guide-pages/config.tsx`、`pages/guide-pages/Index.vue`、`pages/guide-pages/page.route.ts` |
| 4 | 全部页面 | 索引分组：组名、一句话与组内页面卡片，路径上的页写明第几步 | 手写 | `pages/guide-pages/components/PageIndexGroups.vue` |
| 5 | 接你自己的后端 | 页面容器与四块内容接线：对接面示意、三种接口形态（页签）、接口清单、接入步骤（数量从清单数出） | forge 配置与插槽 | `pages/guide-backend/config.tsx`、`pages/guide-backend/page.route.ts` |
| 6 | 接你自己的后端 | 三条路径用到的接口：按路径、形态筛选的列表，约定清单本身即数据源（单测核对模拟后端逐条实现） | forge 配置与插槽 | `pages/guide-backend/config.tsx` |
| 7 | 接你自己的后端 | 页面排布：四块纵向排开、块间留白（页面容器默认槽里多块之间没有间距） | 手写 | `pages/guide-backend/Index.vue` |
| 8 | 接你自己的后端 | 对接面示意：页面 → 接口函数 → 请求链 → HTTP 接口，标出对接面与「你的后端 / 模拟后端」两端 | 手写 | `pages/guide-backend/components/BackendFlow.vue` |
| 9 | 接你自己的后端 | 接口形态样例：规则一段，请求与响应并排 | 手写 | `pages/guide-backend/components/ContractSample.vue` |
| 10 | 接你自己的后端 | 接入步骤：编号列表，每步一句标题一句说明 | 手写 | `pages/guide-backend/components/BackendSteps.vue` |
| 11 | 一页配置换来了什么 | 深案例接线：运行记录的源码原文导入（不会与真实文件不一致），行为清单与记号，左右两块与文件页签 | forge 配置与插槽 | `pages/guide-case/config.tsx`、`pages/guide-case/page.route.ts` |
| 12 | 一页配置换来了什么 | 页面排布：行为与源码左右两栏，窄屏上下排 | 手写 | `pages/guide-case/Index.vue` |
| 13 | 一页配置换来了什么 | 行为清单：本页行数（量度数据）与逐条行为，点一条选中 | 手写 | `pages/guide-case/components/CaseBehaviors.vue` |
| 14 | 一页配置换来了什么 | 只读源码：行号、标出选中行为对应的行并滚进可视区 | 手写 | `pages/guide-case/components/CaseSource.vue` |
| 15 | 改一处要动几行 | 变更场景接线：改动是插进当前源码的真实代码，场景说明、自动得到的行为、后端配合 | forge 配置与插槽 | `pages/guide-cost/config.tsx`、`pages/guide-cost/page.route.ts` |
| 16 | 改一处要动几行 | 差异现算：把插入应用到源码，用 jsdiff 出带上下文的差异与增删行数 | 第三方成熟库 diff | `pages/guide-cost/cost-diff.ts` |
| 17 | 改一处要动几行 | 页面排布：场景纵向排开、块间留白 | 手写 | `pages/guide-cost/Index.vue` |
| 18 | 改一处要动几行 | 场景卡片：增删行数、同时自动得到的行为、后端配合，下面是带行号的差异 | 手写 | `pages/guide-cost/components/CostScenario.vue` |
| 19 | 靠什么保证可靠 | 工程证据清单：每项保证什么、命令、去哪看、什么时候跑（单测核对命令与路径真实存在） | forge 配置与插槽 | `pages/guide-evidence/config.tsx`、`pages/guide-evidence/Index.vue`、`pages/guide-evidence/page.route.ts` |
| 20 | 靠什么保证可靠 | 证据卡片：标题、跑的时机、保证什么、命令与路径 | 手写 | `pages/guide-evidence/components/EvidenceList.vue` |
| 21 | 外壳 | 应用外框：侧栏菜单、顶栏、面包屑、路由守卫 | forge 配置与插槽 | `App.vue`、`router/index.ts` |
| 22 | 外壳 | 菜单徽标：新功能标记与排队中的访客数 | forge 配置与插槽 | `config/tour-plugin.ts`、`App.vue` |
| 23 | 外壳 | 主题风格与亮暗切换 | forge 插件 | `config/theme-plugin.ts` |
| 24 | 外壳 | 新功能导览 | forge 插件 | `config/tour-plugin.ts`、`App.vue` |
| 25 | 外壳 | 事件观察面板（菜单点击、弹窗开合、按钮点击） | forge 插件 | `App.vue` |
| 26 | 外壳 | 能力开关组容器：身份开关单独露出，其余收进「能力演示」下拉，窄屏只留图标 | 手写 | `components/business/capability/CapabilityBar.vue`、`components/business/capability/index.ts`、`App.vue` |
| 27 | 外壳 | 身份切换：管理员 / 坐席 / 只读，换权限码后菜单、路由、按钮随之变化，无权页按守卫转无权限页 | 手写 | `components/business/capability/capability-identity.ts`、`components/business/capability/CapabilityIdentity.vue` |
| 28 | 换主题连导航都能换 | 主题页容器：默认排第一、两套旗舰在前、其余做小卡片，点卡片整站切换主题（风格持久化） | forge 配置与插槽 | `pages/guide-themes/config.tsx`、`pages/guide-themes/page.route.ts` |
| 29 | 换主题连导航都能换 | 页面排布：标题与说明、默认与旗舰大卡片、其余小卡片网格、调色区 | 手写 | `pages/guide-themes/Index.vue` |
| 30 | 换主题连导航都能换 | 主题卡片：缩略图、名称、换的是配色 / 布局尺寸 / 整个外壳与导航结构、一句适合场景、使用中标记 | 手写 | `pages/guide-themes/components/ThemeCard.vue` |
| 31 | 换主题连导航都能换 | 在当前主题上现场调色（原顶栏主题定制并进主题页）：亮暗两套即时生效，导出风格预设 JSON、恢复风格原值 | 手写 | `pages/guide-themes/theme-customize.ts`、`pages/guide-themes/components/ThemeCustomizer.vue`、`pages/guide-themes/components/ThemeColorRow.vue` |
| 32 | 外壳 | 窄屏预览：iframe 按 390 / 768 真实视口加载当前页面 | 手写 | `components/business/capability/capability-viewport.ts`、`components/business/capability/CapabilityViewportPreview.vue` |
| 33 | 外壳 | 重放引导：开关组里重新播放新功能导览 | forge 插件 | `components/business/capability/CapabilityBar.vue`、`config/tour-plugin.ts` |
| 34 | 外壳 | 埋点面板开关：EventInspector 显示 / 隐藏，偏好存本机 | 手写 | `components/business/capability/capability-inspector.ts`、`App.vue` |
| 35 | 登录（模板自带） | 账号密码登录（模板自带页） | forge 配置与插槽 | `pages/common/Login.vue` |
| 36 | 全局弹窗 | 全局弹窗登记：会话过期、快速新建、素材选择 | forge 配置与插槽 | `modals/index.ts` |
| 37 | 全局弹窗 | 会话过期原地重新登录弹窗 | 手写 | `modals/login/LoginModal.vue` |
| 38 | 全局弹窗 | 任意页快速新建稿件 | forge 配置与插槽 | `modals/quick-create/config.tsx`、`modals/quick-create/QuickCreateModal.vue` |
| 39 | 全局弹窗 | 素材选择（稿件编辑与对话创作共用） | forge 配置与插槽 | `modals/asset-picker/config.tsx` |
| 40 | 全局弹窗 | 素材选择：卡片排版、预览与选中态 | 手写 | `modals/asset-picker/AssetPickerModal.vue` |
| 41 | 稿件 | 搜索、表格、分页、新建按钮、行操作 | forge 配置与插槽 | `pages/drafts/config.tsx` |
| 42 | 稿件 | 导出 CSV | forge 配置与插槽 | `pages/drafts/config.tsx` |
| 43 | 稿件 | 发布、退回（带确认） | forge 配置与插槽 | `pages/drafts/config.tsx`、`pages/drafts/Index.vue` |
| 44 | 稿件 | 正文 Markdown 预览 | 第三方成熟库 md-editor-v3 | `pages/drafts/components/DraftPreview.vue` |
| 45 | 稿件 | 详情面板排版：封面、摘要、标签与正文 | 手写 | `pages/drafts/components/DraftPreview.vue` |
| 46 | 编辑稿件 | 标题、标签、封面上传、校验 | forge 配置与插槽 | `pages/draft-edit/spaces/draft-form/config.tsx` |
| 47 | 编辑稿件 | 正文 Markdown 编辑 | 第三方成熟库 md-editor-v3 | `pages/draft-edit/components/MarkdownField.vue` |
| 48 | 编辑稿件 | 把 Markdown 编辑器包成表单项（v-model 接线与暗色跟随） | 手写 | `pages/draft-edit/components/MarkdownField.vue` |
| 49 | 编辑稿件 | AI 帮写：按表单结构流式填表 | forge-kit | `pages/draft-edit/spaces/draft-form/config.tsx` |
| 50 | 编辑稿件 | 保存、选封面素材 | forge 配置与插槽 | `pages/draft-edit/config.tsx` |
| 51 | 编辑稿件 | 按路由参数切新建与编辑，底边操作条接线 | 手写 | `pages/draft-edit/Index.vue` |
| 52 | 编辑稿件 | 表单回填与提交前校验 | 手写 | `pages/draft-edit/spaces/draft-form/DraftForm.vue` |
| 53 | 素材库 | 网格视图与搜索 | forge 配置与插槽 | `pages/materials/config.tsx` |
| 54 | 素材库 | 上传图片与视频 | forge 配置与插槽 | `pages/materials/modals/upload/config.tsx`、`pages/materials/modals/upload/UploadModal.vue` |
| 55 | 素材库 | 卡片插槽接线 | forge 配置与插槽 | `pages/materials/Index.vue` |
| 56 | 素材库 | 素材卡片单项排版（含图片、视频预览） | 手写 | `pages/materials/components/MaterialCard.vue` |
| 57 | 生成任务 | 列表自动刷新任务状态 | forge 配置与插槽 | `pages/tasks/config.tsx` |
| 58 | 生成任务 | 详情页签与懒加载 | forge 配置与插槽 | `pages/tasks/Index.vue`、`pages/tasks/config.tsx` |
| 59 | 生成任务 | 参数页签：用 Element Plus 描述列表排版 | 手写 | `pages/tasks/spaces/params/TaskParams.vue` |
| 60 | 生成任务 | 执行步骤树与节点进出料 | forge-kit | `pages/tasks/spaces/steps/TaskSteps.vue` |
| 61 | 生成任务 | 产物页签：正文预览 | 第三方成熟库 md-editor-v3 | `pages/tasks/spaces/outputs/TaskOutputs.vue` |
| 62 | 流程模板 | 模板列表、搜索与启停 | forge 配置与插槽 | `pages/flow-templates/config.tsx` |
| 63 | 流程模板 | 最近一次运行：步骤树与进出料 | forge-kit | `pages/flow-templates/components/TemplateLastRun.vue` |
| 64 | 流程模板 | 最近运行区块的标题与空态排版 | 手写 | `pages/flow-templates/components/TemplateLastRun.vue` |
| 65 | 流程编排 | 流程画布、素材面板、自定义节点；不带 id 进来时打开第一条模板 | forge-kit | `pages/flow-editor/config.tsx`、`pages/flow-editor/Index.vue` |
| 66 | 流程编排 | 画布外框：标题写流程名与步数，「试运行这条流程」带着流程去调试页 | forge 配置与插槽 | `pages/flow-editor/config.tsx`、`pages/flow-editor/Index.vue` |
| 67 | 对话创作 | 多会话对话与流式输出 | forge-kit | `pages/chat/Index.vue`、`pages/chat/config.tsx` |
| 68 | 对话创作 | 右栏引用素材（窄栏列表） | forge 配置与插槽 | `pages/chat/spaces/asset-rail/config.tsx` |
| 69 | 对话创作 | 右栏素材卡片与窄栏推荐接线 | 手写 | `pages/chat/spaces/asset-rail/AssetRail.vue` |
| 70 | 对话创作 | 对话区与右栏的页面布局样式 | 手写 | `pages/chat/Index.vue` |
| 71 | 工作台 | 统计数字卡与栅格排版（用 Element Plus ElStatistic） | 手写 | `pages/workbench/components/StatCards.vue` |
| 72 | 工作台 | 近两周产出趋势图：ECharts 折线，颜色取 forge 当前主题色、随风格与深浅色切换 | 第三方成熟库 vue-echarts | `pages/workbench/components/TrendChart.vue`、`pages/workbench/components/trend-chart-option.ts` |
| 73 | 工作台 | 最近任务（嵌入式列表详情） | forge 配置与插槽 | `pages/workbench/spaces/recent-tasks/config.tsx` |
| 74 | 工作台 | 公告条与快速新建 | 手写 | `pages/workbench/Index.vue` |
| 75 | 团队成员 | 成员列表与搜索 | forge 配置与插槽 | `pages/members/config.tsx` |
| 76 | 团队成员 | 邀请成员（页面私有弹窗） | forge 配置与插槽 | `pages/members/config.tsx`、`pages/members/modals/invite/config.tsx`、`pages/members/Index.vue` |
| 77 | 个人设置 | 资料表单与保存 | forge 配置与插槽 | `pages/settings/config.tsx`、`pages/settings/Index.vue` |
| 78 | 全站 | 模拟后端与假流式接口 | 第三方成熟库 msw | `api/mock/msw.ts`、`api/mock/handlers/llm.ts` |
| 79 | 坐席工作台 | 会话队列：排队中与进行中、状态标签、等待时长、自动刷新 | forge 配置与插槽 | `pages/service-desk/config.tsx` |
| 80 | 坐席工作台 | 转接、结束备注（页面私有弹窗） | forge 配置与插槽 | `pages/service-desk/config.tsx`、`pages/service-desk/Index.vue`、`pages/service-desk/modals/transfer/config.tsx`、`pages/service-desk/modals/transfer/TransferModal.vue`、`pages/service-desk/modals/close/config.tsx`、`pages/service-desk/modals/close/CloseModal.vue` |
| 81 | 坐席工作台 | 会话区取数与自动刷新，工具条转接 / 结束按身份显示 | forge 配置与插槽 | `pages/service-desk/spaces/conversation/config.tsx` |
| 82 | 坐席工作台 | 消息展示与输入（受控消息列表 + 输入框） | forge-kit | `pages/service-desk/spaces/conversation/DeskConversation.vue`、`pages/service-desk/spaces/conversation/config.tsx` |
| 83 | 坐席工作台 | 会话区排版：消息区定高到可用高、快捷回复与输入区钉在底边、只读身份隐藏输入区，未登录时在输入区的位置提示登录后回复 | 手写 | `pages/service-desk/spaces/conversation/DeskConversation.vue` |
| 84 | 坐席工作台 | 页面右栏放访客信息（按当前会话取资料） | forge 配置与插槽 | `pages/service-desk/Index.vue`、`pages/service-desk/config.tsx`、`pages/service-desk/spaces/visitor/config.tsx` |
| 85 | 坐席工作台 | 访客资料与历史工单展示 | 手写 | `pages/service-desk/spaces/visitor/DeskVisitor.vue` |
| 86 | 坐席工作台 | 访客信息放哪：带右栏的风格放进应用右栏，其余风格放在页面右栏；没有当前会话时给空状态 | forge 配置与插槽 | `pages/service-desk/spaces/visitor/DeskVisitorPanel.vue`、`pages/service-desk/Index.vue` |
| 87 | 会话记录 | 会话记录列表与筛选（坐席、满意度、结束日期） | forge 配置与插槽 | `pages/service-records/config.tsx` |
| 88 | 会话记录 | 导出 CSV | forge 配置与插槽 | `pages/service-records/config.tsx` |
| 89 | 会话记录 | 质检打分表单与保存（只读身份表单只读、保存隐藏） | forge 配置与插槽 | `pages/service-records/config.tsx`、`pages/service-records/Index.vue` |
| 90 | 会话记录 | 完整对话回放 | forge-kit | `pages/service-records/components/RecordReplay.vue` |
| 91 | 会话记录 | 会话概要与回放排版 | 手写 | `pages/service-records/components/RecordReplay.vue` |
| 92 | 访客端聊天窗 | 预览页容器与新窗口打开 | forge 配置与插槽 | `pages/service-visitor/config.tsx`、`pages/service-visitor/Index.vue` |
| 93 | 访客端聊天窗 | 手机宽度的 iframe 预览框 | 手写 | `pages/service-visitor/components/PhonePreview.vue` |
| 94 | 外壳 | 访客端聊天窗独立入口（visitor.html）：不登录、不进后台布局，对话与流式回复由 agent kit 承接（回复为模拟）；访客要退款时对话里出 A2UI 申请表与确认卡 | forge-kit | `visitor/App.vue`、`visitor/main.ts` |
| 95 | 外壳 | 侧栏只列首页、三段入口与全部页面：页面登记写 entry 即挂到入口下，只写 group 的页不进侧栏、从索引进 | forge 配置与插槽 | `page-entries.ts`、`page-registry.ts`、`page-routes.ts` |
| 96 | 外壳 | 路径步骤条：三条路径上的页面在顶部标出要完成的事、走到第几步与下一步 | 手写 | `page-paths.ts`、`components/business/path/PathSteps.vue`、`components/business/path/index.ts` |
| 97 | 外壳 | 「模拟数据」小标记：顶栏常驻，点开看本页数据怎么模拟的（页面登记的 mock）与接后端的入口 | 手写 | `components/business/page-info/PageMockBadge.vue`、`App.vue` |
| 98 | 外壳 | 本页构成面板：顶栏「构成」打开抽屉，四类行数、手写与粘合的文件各做什么、功能由谁承接（数据来自量度命令） | 手写 | `components/business/page-info/PageComposition.vue`、`components/business/page-info/index.ts`、`App.vue` |
| 99 | 外壳 | 组内页的位置提示：六组页面不进侧栏，进到这些页时顶栏品牌名旁显示「全部页面 › 组名」，点「全部页面」回索引 | 手写 | `components/business/page-info/PageIndexTrail.vue`、`App.vue` |
| 100 | 外壳 | 应用右栏：页面把一块上下文登记进带右栏外壳的右栏（三联、座舱系等），其余风格留在页面里，不两处重复 | forge 配置与插槽 | `components/business/page-aside/use-page-aside.ts`、`components/business/page-aside/PageAsideHost.vue`、`components/business/page-aside/index.ts`、`App.vue` |
| 101 | 文档管理 | 文档列表：名称、状态筛选，解析状态标签，解析进度靠自动刷新推进 | forge 配置与插槽 | `pages/knowledge-docs/config.tsx` |
| 102 | 文档管理 | 上传文档（页面私有弹窗；上传按钮按身份显示） | forge 配置与插槽 | `pages/knowledge-docs/config.tsx`、`pages/knowledge-docs/Index.vue`、`pages/knowledge-docs/modals/upload/config.tsx`、`pages/knowledge-docs/modals/upload/UploadModal.vue` |
| 103 | 文档管理 | 详情区取文档信息与切片统计（列表行状态一变就重拉），查看切片、删除带确认（删除按身份显示） | forge 配置与插槽 | `pages/knowledge-docs/spaces/stats/config.tsx`、`pages/knowledge-docs/Index.vue` |
| 104 | 文档管理 | 文档信息、切片统计与命中最多的切片展示 | 手写 | `pages/knowledge-docs/spaces/stats/DocStats.vue` |
| 105 | 切片查看 | 切片列表：按文档、正文关键词筛选，?doc= 深链叠加进搜索条件，?chunk= 直接选中 | forge 配置与插槽 | `pages/knowledge-chunks/config.tsx`、`pages/knowledge-chunks/Index.vue` |
| 106 | 切片查看 | 编辑切片（页面私有弹窗；固定底边按钮按身份隐藏） | forge 配置与插槽 | `pages/knowledge-chunks/config.tsx`、`pages/knowledge-chunks/Index.vue`、`pages/knowledge-chunks/modals/edit/config.tsx`、`pages/knowledge-chunks/modals/edit/EditModal.vue` |
| 107 | 切片查看 | 切片正文 Markdown 预览（主题跟随深浅色） | 第三方成熟库 md-editor-v3 | `pages/knowledge-chunks/components/ChunkPreview.vue` |
| 108 | 切片查看 | 切片信息排版：序号、字数、命中次数、编辑时间 | 手写 | `pages/knowledge-chunks/components/ChunkPreview.vue` |
| 109 | 检索测试 | 检索表单（查询词、topK、阈值）与命中列表（分数、所属文档、片段）；检索为模拟，说明写在页面登记里（顶栏「模拟数据」点开可见） | forge 配置与插槽 | `pages/knowledge-search/config.tsx`、`pages/knowledge-search/Index.vue`、`pages/knowledge-search/page.route.ts` |
| 110 | 检索测试 | 点命中跳切片查看页（带 ?doc= 与 ?chunk=） | forge 配置与插槽 | `pages/knowledge-search/config.tsx`、`pages/knowledge-search/Index.vue` |
| 111 | 知识库问答 | 单会话对话与流式回答（独立会话库），进门先以用户名义问一个示例问题；回答为模拟，说明写在页面登记里 | forge-kit | `pages/knowledge-qa/Index.vue`、`pages/knowledge-qa/config.tsx`、`pages/knowledge-qa/page.route.ts` |
| 112 | 知识库问答 | 引用来源：帧转换器把回答帧上的引用字段转成 data-citations 片段，经对话的 #part 插槽交给引用卡片 | forge-kit | `pages/knowledge-qa/config.tsx`、`pages/knowledge-qa/Index.vue` |
| 113 | 知识库问答 | 引用卡片：标号、文档与段落、命中片段，点卡片去切片页定位到那一段（kit 没有引用来源组件） | 手写 | `pages/knowledge-qa/components/QaCitations.vue` |
| 114 | 知识库问答 | 右栏「本次对话的引用来源」：把各次回答引用过的切片按文档归组，点一条去切片页定位（带右栏的风格才出现） | 手写 | `pages/knowledge-qa/components/QaSources.vue` |
| 115 | 用量与成本 | 看板容器、时间范围与模型筛选、各卡片取数（改筛选一起重拉） | forge 配置与插槽 | `pages/ops-usage/config.tsx`、`pages/ops-usage/Index.vue` |
| 116 | 用量与成本 | 汇总数字（用 Element Plus ElStatistic） | 手写 | `pages/ops-usage/components/UsageSummary.vue` |
| 117 | 用量与成本 | 看板栅格排版：汇总占满一行，图表卡片按宽度自动分列 | 手写 | `pages/ops-usage/components/UsageBoard.vue` |
| 118 | 用量与成本 | 用量图表：ECharts 按日趋势、按模型占比、费用排行，颜色取 forge 当前主题色、随风格与深浅色切换 | 第三方成熟库 vue-echarts | `pages/ops-usage/components/UsageChart.vue`、`pages/ops-usage/components/usage-chart-option.ts` |
| 119 | 提示词管理 | 提示词列表与搜索 | forge 配置与插槽 | `pages/ops-prompts/config.tsx` |
| 120 | 提示词管理 | 详情页签：当前版本、历史版本、版本对比 | forge 配置与插槽 | `pages/ops-prompts/Index.vue`、`pages/ops-prompts/config.tsx` |
| 121 | 提示词管理 | 当前版本：概要与正文预览（用 Element Plus 描述列表与只读输入框） | 手写 | `pages/ops-prompts/components/PromptCurrent.vue` |
| 122 | 提示词管理 | 历史版本列表（嵌入式列表） | forge 配置与插槽 | `pages/ops-prompts/spaces/history/config.tsx`、`pages/ops-prompts/spaces/history/PromptHistory.vue` |
| 123 | 提示词管理 | 版本对比：选两个版本 | forge 配置与插槽 | `pages/ops-prompts/spaces/compare/config.tsx`、`pages/ops-prompts/spaces/compare/PromptCompare.vue` |
| 124 | 提示词管理 | 版本对比：逐行差异计算（jsdiff） | 第三方成熟库 diff | `pages/ops-prompts/spaces/compare/prompt-diff.ts` |
| 125 | 提示词管理 | 版本对比：差异排版（增删记号、行号与底色） | 手写 | `pages/ops-prompts/spaces/compare/PromptDiff.vue` |
| 126 | 提示词管理 | 发布新版本（页面私有弹窗，只有管理员身份可见） | forge 配置与插槽 | `pages/ops-prompts/config.tsx`、`pages/ops-prompts/Index.vue`、`pages/ops-prompts/modals/publish/config.tsx`、`pages/ops-prompts/modals/publish/PublishModal.vue` |
| 127 | 模型配置 | 模型配置表单与保存：默认模型、温度、最大 tokens、各模型启用与单价（只读身份表单只读、保存隐藏） | forge 配置与插槽 | `pages/ops-models/config.tsx`、`pages/ops-models/Index.vue` |
| 128 | 运行记录 | 运行记录列表：按流程、状态、开始日期筛选，状态标签、耗时与步骤数，排队与运行中的记录靠自动刷新推进；选中的运行镜像到 ?id=，可从调试页直达；运行为模拟，说明写在页面登记里 | forge 配置与插槽 | `pages/flow-runs/config.tsx`、`pages/flow-runs/Index.vue`、`pages/flow-runs/page.route.ts` |
| 129 | 运行记录 | 详情三页签（步骤树、入参出参、耗时）；没跑完的那一条详情自动刷新，跑完自动关 | forge 配置与插槽 | `pages/flow-runs/config.tsx`、`pages/flow-runs/Index.vue` |
| 130 | 运行记录 | 步骤树与选中步的进料输出（并行支、瀑布条），整次运行的入参与出参 | forge-kit | `pages/flow-runs/Index.vue` |
| 131 | 运行记录 | 耗时页签：每步耗时与占整次运行的比例条，并行支的子步缩进一级 | forge 配置与插槽 | `pages/flow-runs/config.tsx`、`pages/flow-runs/Index.vue` |
| 132 | 流程调试 | 调试入参：选流程（从流程编排带过来时预选）、主题、语气、目标字数、模拟失败，校验后开始调试；运行为模拟，说明写在页面登记里 | forge 配置与插槽 | `pages/flow-debug/config.tsx`、`pages/flow-debug/Index.vue`、`pages/flow-debug/page.route.ts` |
| 133 | 流程调试 | 执行视图：按运行 id 取调试状态，工具条单步 / 继续只在暂停时出现，继续后自动刷新跟进、停下或结束自动关；跑完出现「看这次运行的结果」，去运行记录选中这一次 | forge 配置与插槽 | `pages/flow-debug/config.tsx`、`pages/flow-debug/Index.vue` |
| 134 | 流程调试 | 逐步执行的步骤树：选中最新跑到的一步，右侧看这一步的进料与输出 | forge-kit | `pages/flow-debug/Index.vue`、`pages/flow-debug/config.tsx` |
| 135 | 流程调试 | 右栏单步日志：窄列表按状态里的日志条数取，与步骤树同一时刻，新的在上；未开始调试时空态 | forge 配置与插槽 | `pages/flow-debug/config.tsx`、`pages/flow-debug/Index.vue` |
| 136 | 能力开关说明 | 能力开关说明：外壳每项能力的接入代码量（四类行数与接入文件，数据来自量度命令） | forge 配置与插槽 | `pages/ops-capabilities/config.tsx`、`pages/ops-capabilities/Index.vue` |
| 137 | 富文本编辑 | 富文本页容器：取文档回填标题与正文，底边保存（保存后重拉，详情标题显示最近保存时间） | forge 配置与插槽 | `pages/other-richtext/config.tsx`、`pages/other-richtext/Index.vue` |
| 138 | 富文本编辑 | 富文本工具栏按钮清单：加粗、斜体、标题、无序 / 有序列表、引用、撤销重做（激活与可用态随光标） | forge 配置与插槽 | `pages/other-richtext/config.tsx` |
| 139 | 富文本编辑 | 富文本正文编辑：HTML 进出（Tiptap StarterKit） | 第三方成熟库 @tiptap/vue-3 | `pages/other-richtext/components/RichTextField.vue` |
| 140 | 富文本编辑 | 把 Tiptap 包成表单项：v-model 接线、命令名映射到编辑器命令、编辑区样式只用主题变量（深浅色跟随） | 手写 | `pages/other-richtext/components/RichTextField.vue` |
| 141 | 语音客服示意 | 语音页容器：通话状态条（状态 · 时长 · 来电人）与开始 / 暂停 / 重放 / 挂断；实时部分为模拟，说明写在页面登记里 | forge 配置与插槽 | `pages/other-voice/config.tsx`、`pages/other-voice/Index.vue`、`pages/other-voice/page.route.ts` |
| 142 | 语音客服示意 | 回放计时器：通话中才推进，随页面激活态绑解 | forge 配置与插槽 | `pages/other-voice/config.tsx` |
| 143 | 语音客服示意 | 按播放进度切出字幕、意图与波形（预置脚本回放，纯函数带单测） | 手写 | `pages/other-voice/components/voice-frame.ts` |
| 144 | 语音客服示意 | 通话波形：SVG 条形，颜色按说话方取主题变量 | 手写 | `pages/other-voice/components/VoiceWave.vue` |
| 145 | 语音客服示意 | 意图标签：ElTag 带置信度，最新一条高亮 | 手写 | `pages/other-voice/components/VoiceIntents.vue` |
| 146 | 语音客服示意 | 转写字幕列表：说话人、时间、文字，说到一半的一句带光标，新句滚到底 | 手写 | `pages/other-voice/components/VoiceCaptions.vue` |
| 147 | AI 在对话里给出表单 | 对话页容器：AI 在对话里给出表单（流式对话、会话存本地、工具调用的渲染口） | forge 配置与插槽 | `pages/other-a2ui/config.tsx`、`pages/other-a2ui/Index.vue` |
| 148 | 外壳 | A2UI 界面渲染：智能体用 A2UI 描述的申请表与确认卡用 forge 组件渲染、跟随主题，校验由协议的 checks 求值 | forge-kit | `components/business/a2ui-chat/A2uiChatToolPart.vue` |
| 149 | 外壳 | 界面渲染工具登记与人在环回发：工具定义取 kit-a2ui，执行体挂起等用户，动作整理成工具结果回发 | forge-kit | `components/business/a2ui-chat/use-a2ui-chat.ts`、`components/business/a2ui-chat/index.ts` |
| 150 | 外壳 | 界面块的展示外框：只读与中止提示、可展开的 A2UI 原文（访客端不显示） | 手写 | `components/business/a2ui-chat/A2uiChatToolPart.vue` |
