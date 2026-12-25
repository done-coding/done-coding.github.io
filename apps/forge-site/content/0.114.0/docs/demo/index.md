# 演示项目：AI 内容工作室

用 forge 搭的一个完整应用。每个页面都只选一个页面级组件（`AppPageListDetailLayout` / `AppPageDetail` / `AppPage`），配置写在页面的 `config.tsx`，页面文件只放插槽内容；下面每页的结构树写明「页面级组件 → 空间 → 配置键或插槽」。

[打开演示](../../demo/)（数据为浏览器内的模拟数据，任意账号密码可登录，刷新即复位）

| 页面 | 地址 | 结构树 |
| --- | --- | --- |
| 首页 | [/home](../../demo/#/home) | [查看](./showcase-home.md) |
| 一页配置换来了什么 | [/how/case](../../demo/#/how/case) | [查看](./guide-case.md) |
| 文档管理 | [/knowledge/docs](../../demo/#/knowledge/docs) | [查看](./knowledge-docs.md) |
| 知识库问答 | [/knowledge/qa](../../demo/#/knowledge/qa) | [查看](./knowledge-qa.md) |
| 富文本编辑 | [/other/richtext](../../demo/#/other/richtext) | [查看](./other-richtext.md) |
| 工作台 | [/workbench](../../demo/#/workbench) | [查看](./workbench.md) |
| 稿件 | [/drafts](../../demo/#/drafts) | [查看](./drafts.md) |
| 改一处要动几行 | [/how/cost](../../demo/#/how/cost) | [查看](./guide-cost.md) |
| 切片查看 | [/knowledge/chunks](../../demo/#/knowledge/chunks) | [查看](./knowledge-chunks.md) |
| 语音客服示意 | [/other/voice](../../demo/#/other/voice) | [查看](./other-voice.md) |
| 坐席工作台 | [/service/desk](../../demo/#/service/desk) | [查看](./service-desk.md) |
| 会话记录 | [/service/records](../../demo/#/service/records) | [查看](./service-records.md) |
| 流程编排 | [/flow-editor](../../demo/#/flow-editor) | [查看](./flow-editor.md) |
| 靠什么保证可靠 | [/how/evidence](../../demo/#/how/evidence) | [查看](./guide-evidence.md) |
| 检索测试 | [/knowledge/search](../../demo/#/knowledge/search) | [查看](./knowledge-search.md) |
| 素材库 | [/materials](../../demo/#/materials) | [查看](./materials.md) |
| AI 在对话里给出表单 | [/other/a2ui](../../demo/#/other/a2ui) | [查看](./other-a2ui.md) |
| 访客端聊天窗 | [/service/visitor](../../demo/#/service/visitor) | [查看](./service-visitor.md) |
| 接你自己的后端 | [/build/backend](../../demo/#/build/backend) | [查看](./guide-backend.md) |
| 全部页面 | [/pages](../../demo/#/pages) | [查看](./guide-pages.md) |
| 换主题连导航都能换 | [/how/themes](../../demo/#/how/themes) | [查看](./guide-themes.md) |
| 用量与成本 | [/ops/usage](../../demo/#/ops/usage) | [查看](./ops-usage.md) |
| 生成任务 | [/tasks](../../demo/#/tasks) | [查看](./tasks.md) |
| 流程模板 | [/flow-templates](../../demo/#/flow-templates) | [查看](./flow-templates.md) |
| 提示词管理 | [/ops/prompts](../../demo/#/ops/prompts) | [查看](./ops-prompts.md) |
| 对话创作 | [/chat](../../demo/#/chat) | [查看](./chat.md) |
| 运行记录 | [/flow/runs](../../demo/#/flow/runs) | [查看](./flow-runs.md) |
| 模型配置 | [/ops/models](../../demo/#/ops/models) | [查看](./ops-models.md) |
| 流程调试 | [/flow/debug](../../demo/#/flow/debug) | [查看](./flow-debug.md) |
| 团队成员 | [/members](../../demo/#/members) | [查看](./members.md) |
| 个人设置 | [/settings](../../demo/#/settings) | [查看](./settings.md) |
| 能力开关说明 | [/ops/capabilities](../../demo/#/ops/capabilities) | [查看](./ops-capabilities.md) |
| 编辑稿件 | [/drafts/edit](../../demo/#/drafts/edit) | [查看](./draft-edit.md) |

## 每页有多少是配置、多少是手写

下表由 `pnpm demo:measure` 量出（有效行 = 非空、非纯注释行）；手写的是哪些文件、各做什么，以及每项功能由谁承接，见[构成与承接](./measure.md)与各页说明。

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
