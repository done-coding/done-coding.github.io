# 个人设置

当前登录用户的资料与通知偏好（`/settings`）：昵称、邮箱（只读）、简介、任务完成通知。默认模型、温度等模型相关的项在「模型配置」页（`/ops/models`）。进入页面按当前用户 id 取资料并回填表单；底边「保存」先校验，再提交 `profileSave`，成功提示后重拉这一条。数据来自浏览器里的模拟后端（刷新即复位）。

- 页面级组件选 `AppPageDetail`，`id` 取用户 store 里的当前用户 id。
- 回填放在 `detailApi` 里：取数成功即 `parseFormData` 写进表单，页面文件不监听数据变化。
- 表单页限宽居中（`contentCentered` + `contentMaxWidth`，经 `$attrs` 穿透到 AppPage）。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 88 | 72.7% | `config.tsx`、`page.route.ts` |
| 页面文件 | 33 | 27.3% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 121 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 资料表单与保存 | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageDetail`（`detailApi` = `profileDetail` + 回填，`id` = 当前用户，`detailTitle`）
├─ 内容：`#detail`
│  └─ `FormMain`（`form`：昵称、邮箱只读、简介、`notifyOnDone`）
└─ 固定底边：`#detailBottom`
   └─ `ActionBtn` 保存 → `save`（校验 → `profileSave` → 提示 → `refresh`）
```
