# ActionBtnGroup（配置驱动按钮组）

> 引入：`import { ActionBtnGroup } from "@done-coding/forge";`（安装包 `@done-coding/forge`）
>
> 文中的 `bridge`（示例里也叫 `appCoreBridge`）是应用用 `createCoreBridge` 创建的实例，不是包的导出，见[应用搭建](../../../../../../../guide/app-setup.md)。

> 配置驱动按钮组：一个 configs 数组渲染一列按钮——`actionBtnProps` 走 ActionBtn（带确认闸门）或 `props` 走 ElButton（无闸门），`show` 控制显隐、`render` 自由接管。

## 定位

- **何时用**：表格操作列 / 工具栏堆按钮——按配置项数组驱动，多按钮零手写
- **何时不用**：单按钮直接用 `ActionBtn`
- 渲染三态（`ActionBtnConfigItem<Ctx>`）：`actionBtnProps`（走 ActionBtn，带 confirm/beforeOpen，与 props 二选一优先）/ `props`（走 ElButton，无闸门）/ `render`（对标 FormItem.render 三态，完全接管）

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

- `actionBtnProps` 与 `props` 二选一，`actionBtnProps` 优先（走 ActionBtn，带 confirm/beforeOpen）
- `ctx` 透传给每项 actionBtnProps/props/render/show——函数态统一入口
- Fragment 多根，[MUST NOT] 直接传 style attr（外层 [MUST] 包 div）

## 能力边界 / 按需使用

- **`actionBtnProps` 分支（走 ActionBtn，带闸门）：默认推荐。** 绝大多数操作按钮走它（confirm / beforeOpen / 自动 loading 白拿）；`props` 分支（裸 ElButton 无闸门）仅当按钮确实无需闸门且无需 ActionBtn 能力时才用——同项二选一（`actionBtnProps` 优先）。
- **`render`（完全接管）：默认不用。** 仅当按钮内容 / 结构超出 props 表达（自定义复合内容、非按钮形态）才用——对标 FormItem.render 三态（string / Component / (props) => VNode）。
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
| `props`          | `(ctx) => Record<string, any>`                            | 走 ElButton，无闸门                                      |
| `label`          | `string?`                                                 | render 缺省时回退文案                                    |
| `render`         | `string \| Component \| ((props: { ctx: Ctx }) => VNode)` | 对标 FormItem.render 三态，完全接管渲染                  |
| `show`           | `(ctx) => boolean`                                        | false 跳过，缺省 true                                    |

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
- **无闸门语义**：`props` 分支是裸 ElButton——需要确认的按钮 [MUST] 走 actionBtnProps

## 关联

- 内部组件：`ActionBtn`（actionBtnProps 分支）
- 上游：`ListLayout.toolbar`（leftExtraButtons 即 ActionBtnGroup 配置形态）

## bridge 事件（v0.101.0）

仅 `actionBtnProps` 分支参与采集：传入 `{...显式groupMeta,key,index}` 并委托 ActionBtn，Group 自身不发射。`trackKey` 由 actionBtnProps 显式传入，不拿 key/index 冒充业务标识。子组件输出 `source: "group"`，每次点击一次。key 来自配置项，index 为过滤 show 后的渲染序号；rowKey 只接受显式 groupMeta。

`props` 分支继续渲染 ElButton，退出采集，原回调保持原样。这替代了旧版原生按钮的旁路上报；需要继续采集的项改用 actionBtnProps。隐藏或禁用项不发，确认语义见 ActionBtn 文档。
