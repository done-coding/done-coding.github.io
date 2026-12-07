# 检索测试

调检索参数、看命中的页面（`/knowledge/search`）。搜索表单是查询词、topK、相似度阈值，提交后下方列出命中切片：分数、所属文档与序号、命中处的片段；点「查看切片」跳到切片查看页（带 `?doc=` 与 `?chunk=`，直接选中那一条）。检索结果为模拟（说明写在页面登记的 `mock` 里，顶栏「模拟数据」标记点开可见）：后端是浏览器里的模拟后端（MSW），按查询词与切片正文的关键词重叠打分（拉丁词整词、中文相邻两字），不是向量检索，也不调用任何模型；每次命中会让切片的命中次数加一。

- 页面级组件选 `AppPage`：本页是一个查询工具，不是「列表 + 详情」，命中只是跳到别的页面去看。
- 查询表单直接用 `ListLayout` 的搜索表单（`list` 配置）：查询、重置、空态都由列表组件承接，不另写一份表单再去驱动列表刷新。
- 检索接口一次返回不超过 topK 条，在 `@/api` 里用 `createListOnceApi` 包成标准分页，页面关掉分页器。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 116 | 86.6% | `config.tsx`、`page.route.ts` |
| 页面文件 | 18 | 13.4% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 134 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 检索表单（查询词、topK、阈值）与命中列表（分数、所属文档、片段）；检索为模拟，说明写在页面登记里（顶栏「模拟数据」点开可见） | forge 配置与插槽 | `config.tsx`、`Index.vue`、`page.route.ts` |
| 点命中跳切片查看页（带 ?doc= 与 ?chunk=） | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered` 关）
└─ 默认槽：`ListLayout`（`listProps`：`knowledgeSearch`；`title` 命中切片；`showPager` 关）
   ├─ 搜索：`searchList`（查询词、`topK`、阈值 `ElInputNumber`）
   └─ 列：`columns`（分数 `ElProgress`、所属文档、片段、操作 `ActionBtnGroup` 查看切片 → `goChunk`）
```
