# ActionBtnGroup（配置驱动按钮组）

> 引入：`import { ActionBtnGroup } from "@done-coding/forge";`（安装包 `@done-coding/forge`）
>
> 文中的 `bridge`（示例里也叫 `appCoreBridge`）是应用用 `createCoreBridge` 创建的实例，不是包的导出，见[应用搭建](../../../../../../../guide/app-setup.md)。

> 配置驱动按钮组：一个 configs 数组渲染一列按钮——`actionBtnProps` / `props` 两个工厂键都渲染 ActionBtn，`show` 控制显隐、`render` 自由接管。

## 定位

- **何时用**：表格操作列 / 工具栏堆按钮——按配置项数组驱动，多按钮零手写
- **何时不用**：单按钮直接用 `ActionBtn`
- 渲染三态（`ActionBtnConfigItem<Ctx>`）：`actionBtnProps`（与 props 二选一优先）/ `props`（两者都渲染 ActionBtn）/ `render`（对标 FormItem.render 三态，完全接管）

## 快速上手（最小可用）

挂载（`action-btn-group/showcase/Index.vue`）：

```html
<ActionBtnGroup :configs="scene1Configs" :ctx="row" />
```

单项配置（popconfirm 默认模式 + ctx 入参）：

```ts
{
  key: "1a",
  label: "1A：popconfirm（默认模式）",
  actionBtnProps: (c) => ({
    type: "warning",
    confirmConfig: { title: `归档 ${c.row.name}?`, type: "warning" },
    onClick: () => {
      lastAction.value = `1A popconfirm 归档：${c.row.name}`;
      ElMessage.success("已归档(popconfirm)");
    },
  }),
},
```

表格操作列在 `render` 里用 `h` 挂载时，给组件写明上下文类型，配置与 `ctx` 就都有检查，不用强转：

```ts
import { h } from "vue";
import { ActionBtnGroup } from "@done-coding/forge";
import type { ActionBtnConfigItem } from "@done-coding/forge";

interface Order {
  id: string;
  title: string;
}
interface RowActionCtx {
  row: Order;
  refresh: () => void;
}

const rowActions: ActionBtnConfigItem<RowActionCtx>[] = [
  {
    key: "remove",
    label: "删除",
    actionBtnProps: ({ row, refresh }) => ({
      link: true,
      type: "danger",
      confirmConfig: { title: `删除「${row.title}」？` },
      onClick: async () => refresh(),
    }),
  },
];

const renderActions = (row: Order, refresh: () => void) =>
  h(ActionBtnGroup<RowActionCtx>, {
    configs: rowActions,
    ctx: { row, refresh },
  });
```

**要点**：

- `actionBtnProps` 与 `props` 二选一，`actionBtnProps` 优先
- `ctx` 透传给每项 actionBtnProps/props/render/show——函数态统一入口
- Fragment 多根，[MUST NOT] 直接传 style attr（外层 [MUST] 包 div）

## 能力边界 / 按需使用

- **`actionBtnProps` / `props`**：两个键都渲染 ActionBtn（confirm / beforeOpen / 自动 loading / 徽标），新代码用 `actionBtnProps`。区别只有两点：`props` 没传的 `type` / `disabled` / `plain` 等仍由 ElButton 决定（沿用外层表单禁用态与全局按钮配置）；`props` 返回值里带 `loading` 时渲染 ElButton，保留外部控制的转圈。
- **`render`（完全接管）：默认不用。** 仅当按钮内容 / 结构超出 props 表达（自定义复合内容、非按钮形态）才用——对标 FormItem.render 三态（string / Component / (props) => VNode）。
- **`permission`（按钮级权限）**：单码 / 数组（任一持有即可）/ `{ key, check }`，判定与 `v-permission`、`usePermission().can` 同一口径；无权时不渲染，与 `show` 同时满足才显示。要全部持有时传 `{ key, check: permissionCheckAll }`。有权限要求而应用未 `app.use(bridge)` 时按无权处理。
- **`show`（显隐过滤）：默认全显（缺省 true）。** 仅当按钮需按上下文动态显隐（如选中行才出现的操作）才配 `(ctx) => boolean`。
- **`defaultSize`：默认不强加。** 仅当整组按钮需统一基础 size 时传；业务侧显式 size 优先（spread 在后覆盖）。

## API

> ⚠️ API 以 types.ts 与组件源码为真相源；与文档冲突时以源码为准。

### Props（泛型 `Ctx` = 渲染上下文）

| name          | type                                            | 默认        | 语义                                                              |
| ------------- | ----------------------------------------------- | ----------- | ----------------------------------------------------------------- |
| `configs`     | `ActionBtnConfigItem<Ctx>[]?`                   | `[]`        | 按钮配置列表                                                      |
| `ctx`         | `Ctx`（必填）                                   | —           | 渲染上下文，透传给每项 actionBtnProps/props/render/show           |
| `defaultSize` | `ActionBtnSize?`（"large"\|"default"\|"small"） | 不传=不强加 | 基础 size 注入；业务侧返回对象内显式 size 优先（spread 在后覆盖） |

**ActionBtnConfigItem\<Ctx\> 渲染三态**：

| 字段             | type                                                      | 语义                                                     |
| ---------------- | --------------------------------------------------------- | -------------------------------------------------------- |
| `key`            | `string`（必填）                                          | 项唯一键                                                 |
| `actionBtnProps` | `(ctx) => Record<string, any>`                            | 走 ActionBtn，带 confirm/beforeOpen；与 props 二选一优先 |
| `props`          | `(ctx) => Record<string, any>`                            | 同样走 ActionBtn；返回值含 `loading` 时走 ElButton       |
| `label`          | `string?`                                                 | render 缺省时回退文案                                    |
| `render`         | `string \| Component \| ((props: { ctx: Ctx }) => VNode)` | 对标 FormItem.render 三态，完全接管渲染                  |
| `show`           | `(ctx) => boolean`                                        | false 跳过，缺省 true                                    |
| `permission`     | `PermissionCheckTarget?`                                  | 无权时不渲染，与 `show` 同时生效                         |

### Emits

无

### Slots

无

### Expose

无

## 反模式 / 注意

- **直接给 Fragment 传 style attr**：[MUST NOT]——多根 Fragment 无法落 style，外层包 div
- **同项同配 actionBtnProps 与 props**：二选一（actionBtnProps 优先），语义混用易困惑
- **defaultSize 覆盖**：业务侧显式 size 覆盖注入（spread 在后），无需担心注入污染
- **在 `props` 里写 `loading`**：该项退回 ElButton，确认与自动转圈都没有；要这些能力就让 `onClick` 返回 Promise

## 关联

- 内部组件：`ActionBtn`
- 上游：`ListLayout.toolbar`（leftExtraButtons 即 ActionBtnGroup 配置形态）

## bridge 事件（v0.101.0）

渲染 ActionBtn 的项参与采集（`actionBtnProps` 与 `props` 一样）：传入 `{...显式groupMeta,key,index}` 并委托 ActionBtn，Group 自身不发射。`trackKey` 由 actionBtnProps 显式传入，不拿 key/index 冒充业务标识。子组件输出 `source: "group"`，每次点击一次。key 来自配置项，index 为过滤 show 后的渲染序号；rowKey 只接受显式 groupMeta。

`props` 返回值含 `loading` 而渲染 ElButton 的项不采集。隐藏或禁用项不发，确认语义见 ActionBtn 文档。
