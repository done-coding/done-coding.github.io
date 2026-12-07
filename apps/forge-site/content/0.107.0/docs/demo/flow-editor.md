# 流程编排

「我要做类似的产品」入口下的「跑通一条生成流程」（`/flow-editor`）：按 `?id=` 打开一个流程模板的画布（forge-kit-flow 的 `FlowBox`，基于 AntV X6）：页面导航条显示模板名并可返回流程模板列表。初始图由模板最近一次运行的步骤排成「开始 → 各步骤 → 结束」一条竖线，每步注明上次运行状态与耗时；左侧素材面板可拖入开始、步骤、判断、结束节点，点节点出端「+」在下方接一个新步骤，选中节点在右侧详情面板编辑，右下角小地图。没有 `?id=` 时打开第一条模板（长文生成），进门就有一条现成的流程。画布外框右侧「试运行这条流程」带着流程去调试页。

演示里画布改动不回存后端（接口未提供保存流程）。

- 在「跑通一条生成流程」路径的第 1 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 247 | 89.2% | `config.tsx`、`page.route.ts` |
| 页面文件 | 30 | 10.8% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 277 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 流程画布、素材面板、自定义节点；不带 id 进来时打开第一条模板 | forge-kit | `config.tsx`、`Index.vue` |
| 画布外框：标题写流程名与步数，「试运行这条流程」带着流程去调试页 | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`showNavBar`、`back` → 流程模板，`title` 随模板名）
├─ `#top`：`PathSteps`（路径步骤条）
└─ 默认插槽：`ViewLayout`（`viewProps`：标题写流程名与步数，`rightExtraButtons`「试运行这条流程」→ `tryRun`；给画布可用高 `viewportHeight`）
   └─ `FlowBox`（`flowProps`：`materialPanelProps` 素材面板、`onGraphCreated` 铺初始图、`onAddNodeRequest` 接新步骤；小地图与节点详情用内置）
```
