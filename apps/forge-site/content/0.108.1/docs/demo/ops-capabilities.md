# 能力开关说明

外壳上作用于所有页面的企业能力（`/ops/capabilities`）：顶栏的主题与深浅色、主题定制、身份切换、窄屏预览、重放引导、埋点面板，以及外框、菜单徽标、访客端入口等。表里每一行是一项能力，列出接入它写了多少代码——按配置、页面文件、粘合、手写四类计行，并列出接入文件。数字由 `pnpm demo:measure` 量出，写进 `src/measure.generated.json`，本页只读它；一个文件被多项能力共用时（如 `App.vue`）整份计入每一项。

- 页面级组件选 `AppPageListDetailLayout`，不配详情即单栏列表；数据是本地的量度结果，列表接口直接返回它。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 65 | 89.0% | `config.tsx`、`page.route.ts` |
| 页面文件 | 8 | 11.0% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 73 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 能力开关说明：外壳每项能力的接入代码量（四类行数与接入文件，数据来自量度命令） | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（单栏）
└─ 列表：`listLayoutProps`（`api` 读量度数据、`columns`：能力、承接、四类行数、合计、接入文件；`showPager` 关）
```
