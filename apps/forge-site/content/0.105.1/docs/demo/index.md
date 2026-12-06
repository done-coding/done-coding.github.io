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

| 分组           | 页面               |          配置 |     页面文件 |         粘合 |          手写 |  合计 | 第三方（不计行）                   | 手写与粘合的文件                                                                               |
| -------------- | ------------------ | ------------: | -----------: | -----------: | ------------: | ----: | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| 橱窗导览       | 首页               |  105（31.5%） |   11（3.3%） |    0（0.0%） |  217（65.2%） |   333 | —                                  | `HomeEntries.vue`                                                                              |
| 橱窗导览       | 一页配置换来了什么 |  174（42.9%） |    0（0.0%） |    0（0.0%） |  232（57.1%） |   406 | —                                  | `CaseBehaviors.vue`、`CaseSource.vue`、`Index.vue`                                             |
| 橱窗导览       | 改一处要动几行     |  113（33.1%） |    0（0.0%） |  49（14.4%） |  179（52.5%） |   341 | diff                               | `CostScenario.vue`、`cost-diff.ts`、`Index.vue`                                                |
| 橱窗导览       | 靠什么保证可靠     |  120（50.2%） |   11（4.6%） |    0（0.0%） |  108（45.2%） |   239 | —                                  | `EvidenceList.vue`                                                                             |
| 橱窗导览       | 接你自己的后端     |  183（38.4%） |    0（0.0%） |    0（0.0%） |  294（61.6%） |   477 | —                                  | `BackendFlow.vue`、`BackendSteps.vue`、`ContractSample.vue`、`Index.vue`                       |
| 橱窗导览       | 全部页面           |   70（37.8%） |   12（6.5%） |    0（0.0%） |  103（55.7%） |   185 | —                                  | `PageIndexGroups.vue`                                                                          |
| 橱窗导览       | 换主题连导航都能换 |  136（20.8%） |    0（0.0%） |    0（0.0%） |  519（79.2%） |   655 | —                                  | `ThemeCard.vue`、`ThemeColorRow.vue`、`ThemeCustomizer.vue`、`Index.vue`、`theme-customize.ts` |
| 内容生产       | 工作台             |  163（45.2%） |   11（3.0%） |  66（18.3%） |  121（33.5%） |   361 | echarts、vue-echarts               | `StatCards.vue`、`trend-chart-option.ts`、`TrendChart.vue`、`Index.vue`                        |
| 内容生产       | 稿件               |  237（71.4%） |   30（9.0%） |   10（3.0%） |   55（16.6%） |   332 | md-editor-v3                       | `DraftPreview.vue`                                                                             |
| 内容生产       | 素材库             |  177（56.7%） |  50（16.0%） |    0（0.0%） |   85（27.2%） |   312 | —                                  | `MaterialCard.vue`                                                                             |
| 内容生产       | 生成任务           |  226（62.8%） |  46（12.8%） |    7（1.9%） |   81（22.5%） |   360 | md-editor-v3                       | `TaskOutputs.vue`、`TaskParams.vue`                                                            |
| 内容生产       | 对话创作           |   94（40.5%） |    0（0.0%） |    0（0.0%） |  138（59.5%） |   232 | —                                  | `Index.vue`、`AssetRail.vue`                                                                   |
| 内容生产       | 编辑稿件           |  199（68.6%） |    0（0.0%） |   28（9.7%） |   63（21.7%） |   290 | md-editor-v3                       | `MarkdownField.vue`、`Index.vue`、`DraftForm.vue`                                              |
| 流程编排       | 流程编排           |  247（89.2%） |  30（10.8%） |    0（0.0%） |     0（0.0%） |   277 | —                                  | —                                                                                              |
| 流程编排       | 流程模板           |  130（73.4%） |  21（11.9%） |    0（0.0%） |   26（14.7%） |   177 | —                                  | `TemplateLastRun.vue`                                                                          |
| 流程编排       | 运行记录           |  261（86.7%） |  40（13.3%） |    0（0.0%） |     0（0.0%） |   301 | —                                  | —                                                                                              |
| 流程编排       | 流程调试           |  242（78.8%） |  65（21.2%） |    0（0.0%） |     0（0.0%） |   307 | —                                  | —                                                                                              |
| 智能客服       | 坐席工作台         |  444（60.9%） |  86（11.8%） |    0（0.0%） |  199（27.3%） |   729 | —                                  | `DeskConversation.vue`、`DeskVisitor.vue`                                                      |
| 智能客服       | 会话记录           |  271（70.0%） |   33（8.5%） |    0（0.0%） |   83（21.4%） |   387 | —                                  | `RecordReplay.vue`                                                                             |
| 智能客服       | 访客端聊天窗       |   36（36.0%） |  17（17.0%） |    0（0.0%） |   47（47.0%） |   100 | —                                  | `PhonePreview.vue`                                                                             |
| 知识库问答     | 文档管理           |  323（65.1%） |   48（9.7%） |    0（0.0%） |  125（25.2%） |   496 | —                                  | `DocStats.vue`                                                                                 |
| 知识库问答     | 知识库问答         |  107（31.2%） |  42（12.2%） |    0（0.0%） |  194（56.6%） |   343 | —                                  | `QaCitations.vue`、`QaSources.vue`                                                             |
| 知识库问答     | 切片查看           |  224（66.9%） |  59（17.6%） |   10（3.0%） |   42（12.5%） |   335 | md-editor-v3                       | `ChunkPreview.vue`                                                                             |
| 知识库问答     | 检索测试           |  116（86.6%） |  18（13.4%） |    0（0.0%） |     0（0.0%） |   134 | —                                  | —                                                                                              |
| 运营与配置     | 用量与成本         |   97（25.8%） |  39（10.4%） | 175（46.5%） |   65（17.3%） |   376 | echarts、vue-echarts               | `usage-chart-option.ts`、`UsageBoard.vue`、`UsageChart.vue`、`UsageSummary.vue`                |
| 运营与配置     | 提示词管理         |  281（51.9%） |  90（16.6%） |   43（7.9%） |  127（23.5%） |   541 | diff                               | `PromptCurrent.vue`、`prompt-diff.ts`、`PromptDiff.vue`                                        |
| 运营与配置     | 模型配置           |  147（80.8%） |  35（19.2%） |    0（0.0%） |     0（0.0%） |   182 | —                                  | —                                                                                              |
| 运营与配置     | 团队成员           |  194（87.8%） |  27（12.2%） |    0（0.0%） |     0（0.0%） |   221 | —                                  | —                                                                                              |
| 运营与配置     | 个人设置           |   86（73.5%） |  31（26.5%） |    0（0.0%） |     0（0.0%） |   117 | —                                  | —                                                                                              |
| 运营与配置     | 能力开关说明       |   65（89.0%） |   8（11.0%） |    0（0.0%） |     0（0.0%） |    73 | —                                  | —                                                                                              |
| 其他形态       | 富文本编辑         |  127（51.0%） |  31（12.4%） |  61（24.5%） |   30（12.0%） |   249 | @tiptap/starter-kit、@tiptap/vue-3 | `RichTextField.vue`                                                                            |
| 其他形态       | 语音客服示意       |  146（31.6%） |   18（3.9%） |    0（0.0%） |  298（64.5%） |   462 | —                                  | `voice-frame.ts`、`VoiceCaptions.vue`、`VoiceIntents.vue`、`VoiceWave.vue`                     |
| 全局           | 全局弹窗           |  159（48.2%） |   17（5.2%） |    0（0.0%） |  154（46.7%） |   330 | —                                  | `AssetPickerModal.vue`、`LoginModal.vue`                                                       |
| 内容生产小计   | 6 页               | 1096（58.1%） |  137（7.3%） |  111（5.9%） |  543（28.8%） |  1887 |                                    |                                                                                                |
| 流程编排小计   | 4 页               |  880（82.9%） | 156（14.7%） |    0（0.0%） |    26（2.4%） |  1062 |                                    |                                                                                                |
| 智能客服小计   | 3 页               |  751（61.8%） | 136（11.2%） |    0（0.0%） |  329（27.1%） |  1216 |                                    |                                                                                                |
| 知识库问答小计 | 4 页               |  770（58.9%） | 167（12.8%） |   10（0.8%） |  361（27.6%） |  1308 |                                    |                                                                                                |
| 运营与配置小计 | 6 页               |  870（57.6%） | 230（15.2%） | 218（14.4%） |  192（12.7%） |  1510 |                                    |                                                                                                |
| 其他形态小计   | 2 页               |  273（38.4%） |   49（6.9%） |   61（8.6%） |  328（46.1%） |   711 |                                    |                                                                                                |
| 合计           |                    | 5700（53.5%） |  926（8.7%） |  449（4.2%） | 3585（33.6%） | 10660 |                                    |                                                                                                |

共 146 项功能：forge 配置与插槽 67、forge 插件 4、forge-kit 12、第三方成熟库 10、手写 53。
