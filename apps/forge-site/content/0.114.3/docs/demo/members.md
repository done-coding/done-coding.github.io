# 团队成员

团队成员列表（`/members`，需登录且有成员管理权限码 `MEMBER_MANAGE`）。按姓名或邮箱搜索、按角色筛选；工具栏「邀请」打开本页私有弹窗，填邮箱、角色与附言后发出邀请，成功后刷新列表，新成员显示为「待接受」。

- 页面级组件选 `AppPageListDetailLayout`，不配详情即单栏列表。
- 邀请弹窗只有这一页用，按页面指南留在页面里：配置的 `modals` 交给页面容器，登记到本页弹窗架子；页面文件经 `v-model:modalRemote` 拿遥控器唤起它（`definePageModal` 声明、本页名字表 `PageModalMap`，页面文件用 `usePageModalRemote` 取遥控器与受检的 `open`，名字写错类型检查即报）。页面私有弹窗的名字不增广 `ModalShelfMap`。
- 页面文件不写插槽：列表由 `listLayoutProps` 内置。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 206 | 88.4% | `config.tsx`、`modals/invite/config.tsx`、`page.route.ts` |
| 页面文件 | 27 | 11.6% | `Index.vue`、`modals/invite/InviteModal.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 233 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 成员列表与搜索 | forge 配置与插槽 | `config.tsx` |
| 邀请成员（页面私有弹窗） | forge 配置与插槽 | `config.tsx`、`modals/invite/config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（单栏）
├─ 列表：`listLayoutProps`（`memberList`、搜索 `list`：关键词与角色、`columns`：角色与状态 `ElTag`）
│  └─ 工具栏：`toolbar` 「邀请」→ `openInvite`
└─ 页面私有弹窗：`modals`（遥控器 `v-model:modalRemote`）
   └─ 弹窗 `InviteModal`：`ModalForm`（邮箱、角色、附言）→ `memberInvite` → `onDone` 刷新列表
```
