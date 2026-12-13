# 模型配置

工作区的模型配置（`/ops/models`）：默认模型、温度、最大 tokens，以及每个模型的启用开关与单价（元 / 千 tokens）。进入页面取当前配置并回填表单；底边「保存」先校验，再提交 `opsModelConfigSave`（默认模型须处于启用状态），成功提示后重拉。只读与坐席身份看得到配置，但表单只读、保存按钮隐藏。数据为模拟：配置存在浏览器里的模拟后端（刷新即复位），不连接真实的模型网关，单价也不参与真实计费。

- 页面级组件选 `AppPageDetail`。模型配置是工作区级的一份配置、没有 id，而 `AppPageDetail` 取数要求有 `id`，这里给一个固定值占位。
- 模型清单是 forge 的嵌套行列表 `nestFormItemList`（每行模型名只读、启用、单价），行数锁定为取到的数量、不出新增按钮；默认模型的候选也来自取到的数据，所以表单在 `detailApi` 里按数据重建并回填。
- 保存是对这份配置的操作，放 `#detailBottom`；按钮用 `ActionBtn` 加 `v-permission` 指令隐藏（演示身份里没有单独的模型配置权限码，借用 `contentPublish`）。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 155 | 80.7% | `config.tsx`、`page.route.ts` |
| 页面文件 | 37 | 19.3% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 0 | 0.0% | — |
| 合计 | 192 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合：无（本页只有配置与页面文件）。

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 模型配置表单与保存：默认模型、温度、最大 tokens、各模型启用与单价（只读身份表单只读、保存隐藏） | forge 配置与插槽 | `config.tsx`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageDetail`（`detailApi` = `opsModelConfigDetail` + 重建表单并回填，`id` 占位，`detailTitle`）
├─ 内容：`#detail`
│  └─ `FormMain`（`form`：`defaultModel`、`temperature`、`maxTokens`、`nestFormItemList` 模型清单：启用 `ElSwitch`、单价 `ElInputNumber`；没有权限时 `formDisabled`）
└─ 固定底边：`#detailBottom`
   └─ `ActionBtn`（v-permission `savePermission`）保存 → `save`（校验 → `opsModelConfigSave` → 提示 → `refresh`）
```
