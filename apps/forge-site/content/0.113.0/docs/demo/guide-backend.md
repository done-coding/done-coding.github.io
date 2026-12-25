# 接你自己的后端

「我要做类似的产品」入口下（`/build/backend`）：页面与后端之间靠什么对接，访客据此判断接自己后端的工作量。四块：对接面示意（页面 → 接口函数 → 请求链 → HTTP 接口，换后端只动最后一层）；三种接口形态的规则与请求、响应样例（普通请求、分页列表、流式回答含引用来源）；三条路径用到的接口清单（可按路径、形态筛选）；换成你的后端要做的五件事（接口数从清单里数出）。

- 接口清单在 `src/api/contract.ts`：模拟后端就是这份约定的一个实现，`src/api/contract.spec.ts` 逐条核对清单里的接口在模拟后端都有 POST 处理器、三条路径都有接口。
- 清单直接作列表的数据源（`createListOnceApi` 包一层，不经请求链：约定本身不需要问后端）。
- 样例按模拟后端的真实返回写（包体 `{ code, message, data }`、列表 `items` 与 `page.totalRecord`、OpenAI 流式帧与 `x_citations`）。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 188 | 39.0% | `config.tsx`、`page.route.ts` |
| 页面文件 | 0 | 0.0% | — |
| 粘合 | 0 | 0.0% | — |
| 手写 | 294 | 61.0% | `components/BackendFlow.vue`（144）、`components/BackendSteps.vue`（51）、`components/ContractSample.vue`（57）、`Index.vue`（42） |
| 合计 | 482 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/BackendFlow.vue`：手写 144 行；判据：原生元素、插值、v-for、样式。做什么：对接面示意：页面 → 接口函数 → 请求链 → HTTP 接口，标出对接面与「你的后端 / 模拟后端」两端（手写）
- `components/BackendSteps.vue`：手写 51 行；判据：原生元素、插值、v-for、样式。做什么：接入步骤：编号列表，每步一句标题一句说明（手写）
- `components/ContractSample.vue`：手写 57 行；判据：原生元素、插值、样式。做什么：接口形态样例：规则一段，请求与响应并排（手写）
- `Index.vue`：手写 42 行；判据：原生元素、样式。做什么：页面排布：四块纵向排开、块间留白（页面容器默认槽里多块之间没有间距，需求池第 19 条）（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 页面容器与四块内容接线：对接面示意、三种接口形态（页签）、接口清单、接入步骤（数量从清单数出） | forge 配置与插槽 | `config.tsx`、`page.route.ts` |
| 三条路径用到的接口：按路径、形态筛选的列表，约定清单本身即数据源（单测核对模拟后端逐条实现） | forge 配置与插槽 | `config.tsx` |
| 页面排布：四块纵向排开、块间留白（页面容器默认槽里多块之间没有间距，需求池第 19 条） | 手写 | `Index.vue` |
| 对接面示意：页面 → 接口函数 → 请求链 → HTTP 接口，标出对接面与「你的后端 / 模拟后端」两端 | 手写 | `components/BackendFlow.vue` |
| 接口形态样例：规则一段，请求与响应并排 | 手写 | `components/ContractSample.vue` |
| 接入步骤：编号列表，每步一句标题一句说明 | 手写 | `components/BackendSteps.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered`、`contentMaxWidth`）
└─ 默认插槽（纵向排开）
   ├─ `ViewLayout`（`flowView`：对接面在哪）→ `BackendFlow`（components）
   ├─ `ViewLayout`（`sampleView`：三种接口形态）→ `TabsMain`（`sampleTabs`）
   │  └─ `#json` / `#list` / `#sse` → `ContractSample`（components：规则 + 请求响应样例）
   ├─ `ListLayout`（`endpointList`：清单数据源；搜索：路径、形态 `FormSelect`；列：接口、形态 `ElTag`、做什么、所在路径）
   └─ `ViewLayout`（`stepsView`：换成你的后端要做的事）→ `BackendSteps`（components）
```
