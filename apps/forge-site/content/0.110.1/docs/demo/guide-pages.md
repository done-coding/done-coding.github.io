# 全部页面

索引页（`/pages`）：六组场景页一页不少，每组一句「别人在做什么」，组内页面逐个可点；在三条路径上的页面标出是哪条路径的第几步，其余标路径地址。页面名与组内顺序取自量度数据（各页 README 标题），与菜单的六组一致。

- 不列构成比例：每页的比例在该页顶栏的「构成」面板里。
- 侧栏里「全部页面」排在三段入口之后；六组页面不进侧栏，只从本页进，所以本页按当前身份隐藏无权进入的页（如只读身份看不到「团队成员」）。页面登记里不写 `group` 与 `entry`，只有首页与本页能在侧栏顶层（`page-routes.ts` 校验）。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 86 | 42.8% | `config.tsx`、`page.route.ts` |
| 页面文件 | 12 | 6.0% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 103 | 51.2% | `components/PageIndexGroups.vue`（103） |
| 合计 | 201 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/PageIndexGroups.vue`：手写 103 行；判据：原生元素、插值、v-for、样式。做什么：索引分组：组名、一句话与组内页面卡片，路径上的页写明第几步（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 全部页面容器：六组页面一个不少，页面名与顺序取自量度数据，标出路径上的页 | forge 配置与插槽 | `config.tsx`、`Index.vue`、`page.route.ts` |
| 索引分组：组名、一句话与组内页面卡片，路径上的页写明第几步 | 手写 | `components/PageIndexGroups.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered`、`contentMaxWidth`）
└─ 默认插槽：`PageIndexGroups`（components：`groups` 六组，组内页面卡片与路径步数）
```
