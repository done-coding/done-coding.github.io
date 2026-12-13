# FormSearch（搜索表单）

> FormMain 的搜索前缀：自带折叠（maxRows 按真实几何换行）+ 内置操作区（展开更多 / 重置 / 查询），search emit 自动并入静态参数。
> 范式页：`apps/reference/src/pages/nav/menu/showcase/`（独立裸用）；ListLayout 内嵌场景见 `apps/reference/src/pages/layout/list-layout/guide/`

## 定位

- **空间一等公民是 `ListLayout` 的搜索侧**：常规列表页 [MUST] 走 `ListLayout`（内部即「FormSearch + TableMain」组合，搜索侧 props 双子扁平化、`staticQuery` 提升为直属 prop）——**FormSearch 一般不直接使用**
- **独立裸用仅当**：纯搜索区页面/组件（无表格，配合外部触发查询）
- **何时不用**：普通录入表单用 `FormMain`；带提交 / 取消操作区的用 `FormSubmitPanel`
- 与 FormMain 的差异：`rowGutter` 默认 14（FormMain 为 8）、`layout` 默认 `{xs:24, sm:12, md:12, lg:8, xl:6}`、`maxRows` 折叠、内置操作区按钮、`staticQuery` 并入 emit、expose 增 trigger 与折叠控制
- 根节点为 WatchSize 包裹的 `.form-search`，`inheritAttrs: false`（attrs 显式转发内层 FormMain）

## 快速上手（最小可用）

最小搜索表单（list / data / @search 即完整）：

```html
<FormSearch :list="list" :data="data" @search="(q: any) => (query = q)" />
```

**要点**：

- `@search` 载荷 = 表单序列化结果 `ExtractFormStringifyFromObject<PO, SO>` **并上 `staticQuery`**——静态参数天然并入，无需手工拼接
- 折叠（`maxRows` 默认 2 收起）+ 展开更多 / 重置 / 查询操作区内置默认即生效，零配置；这几个按钮的文案跟随语言包（中文为「展开更多」「收起更多」「重置」「查询」）
- 单项覆盖走具名槽 `#<config.key>`，scope 是 FormItem 内部 mainProps——`v-bind="scope"` 直透给组件即可

## 能力边界 / 按需使用

- **默认即够用：`list` + `data` + `@search` 即为完整搜索形态**（折叠 + 操作区内置）。以下全部按需开：
- `staticQuery`：默认未设即够用；仅当有非表单静态参数（如固定状态筛选）需并入搜索载荷才设。
- `maxRows`：默认 `2`（收起折叠）即够用；`0`=不折叠全展开，仅当搜索项少 / 页面想全显才设。
- 收起态**至少保留一项**：`maxRows` 小到连「一项 + 操作区」都放不下时（如窄栏里每项独占一行、`maxRows: 1`），仍渲染第一项与操作区（此时实际两行），不会把全部搜索项折叠掉、连「展开更多」一起消失。
- 具名槽 `#<config.key>`：默认关（单项由配置驱动）；仅当单项需要完全自定义渲染（复杂组合控件）才开。
- `compact`：默认关；仅当搜索区落入受限窄栏（独立侧栏搜索）才开——窄栏场景优先容器断点系（`compact` / `layoutByContainer`），而非给单项 layout 写死 span。
- `layoutByContainer`：默认关；仅当容器断点折叠几何需要切到容器档才开。
- expose `triggerSearch()` / `triggerReset()` / `toggleCollapse()`：默认不需要（操作区按钮内置）；仅当外部需程序化触发（如 ListLayout 列插槽注入）才用。
- **AI 填充（trsf36 起默认自动档）**：api 可用（bridge 注册 `aiFillApi` ∥ `aiFillApi` prop）
  即出悬浮触点；`aiFill: false` 关（ListLayout 经 `formSearchProps` 透传）。`description`
  prop 描述本搜索面向的业务（如「用户列表的筛选条件」），组件透传时**自报家门**——
  自动拼接「列表筛选条件表单：把用户意图映射为筛选条件字段，未提及的条件留空」形态语义。
  填充只落条件值，[MUST NOT] 自动触发搜索（查询仍由用户点）。
- **完整能力演示**（staticQuery + 多 slot 覆盖 + 折叠回调）：`apps/reference/src/pages/nav/menu/showcase/`——能力展示，非推荐默认。

## API

> ⚠️ API 以 types.ts 与组件源码为真相源；与文档冲突时以源码为准。

### Props（泛型 `PO` 解析 / `SO` 格式化 / `SQ` 静态参数，`FormSearchProps<PO, SO, SQ>` = FormMainProps + 以下）

| name                | type                                 | 默认                                     | 语义                                                                                               |
| ------------------- | ------------------------------------ | ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `list`              | `FormItemConfigList<PO, SO>`（必填） | —                                        | 同 FormMain，透传                                                                                  |
| `data`              | `PO`（必填）                         | —                                        | 同 FormMain，透传                                                                                  |
| `layout`            | `Partial<ColProps>`                  | `{xs: 24, sm: 12, md: 12, lg: 8, xl: 6}` | 同 FormMain，默认值不同（搜索三列感）                                                              |
| `rowGutter`         | `number`                             | `14`                                     | 同 FormMain，默认值不同（FormMain 为 8）                                                           |
| `layoutScale`       | `number`                             | `1`                                      | 已声明 prop 不入 attrs 且未显式转发——**实际不传递**（内层 FormMain 恒吃默认 1），消费方传了无效    |
| `layoutByContainer` | `boolean`                            | `false`                                  | 开启时折叠几何引擎断点源一并切到容器档                                                             |
| `labelPosition`     | `"right" \| "left" \| "top"`         | `"right"`                                | 标签位置                                                                                           |
| `labelWidth`        | `string`                             | `"auto"`                                 | 标签宽度                                                                                           |
| `staticQuery`       | `SQ`                                 | 未设                                     | 静态参数（非表单非分页），并入搜索 emit 结果                                                       |
| `maxRows`           | `number`                             | `2`                                      | 收起态最多渲染视觉行数（含操作区行），0=不折叠全展开；按真实几何换行计算；放不下一项时至少保留一项 |
| `compact`           | `boolean`                            | `false`                                  | 受限窄栏模式：统一单列 span24 + label 置顶，maxRows 仍外部可控                                     |

### Emits

| 事件            | 载荷                                                                              | 语义                                                                                     |
| --------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `search`        | `data: ExtractFormStringifyFromObject<PO, SO> & SQ`；`type: FormSearchSearchType` | 查询 / 重置 / 单项提交触发（`"search"` / `"reset"` / `"blur"` / `"change"` / `"enter"`） |
| `heightChange`  | `number`                                                                          | 折叠 / 展开容器高度变化                                                                  |
| `visibleChange` | `boolean`                                                                         | 显隐变化                                                                                 |

### Slots

| 槽              | scope                   | 语义                                                                        |
| --------------- | ----------------------- | --------------------------------------------------------------------------- |
| `#<config.key>` | FormItem 内部 mainProps | 覆盖搜索单项（透传 FormMain）                                               |
| `#default`      | —                       | ⚠️ 被内置操作区按钮（展开更多 / 重置 / 查询）占用，消费方默认插槽不会被转发 |

### Expose（`FormSearchInstance<PO, SO>`，extends `Omit<FormMainInstance, "generate" \| "parse" \| "stringify">`）

继承：`validate()` / `resetFields()` / `clearValidate(key?)`（无三方法——搜索无 round-trip 需求）；新增：`triggerSearch()` / `triggerReset()` / `toggleCollapse(nextValue?)` / `isCollapsed: ComputedRef<boolean>`。

## 内置按钮的触发方式（yg4zhz）

「查询」「重置」「展开更多」在 **mousedown** 时触发：抢在输入框失焦之前执行，失焦提交与按钮点击不会各发一次查询。
键盘（焦点在按钮上按 Enter / 空格）、读屏器激活与脚本 `button.click()` 不产生 mousedown，它们派发的 `click` 事件 `detail === 0`，由 click 路径触发；
指针点击的 `click`（`detail ≥ 1`）已由 mousedown 处理过，跳过，不会重复查询。

## 重置恢复成什么（wl96ec）

「重置」调 `FormMain.resetFields()`，即 Element Plus `ElForm.resetFields()`：每项恢复成**该表单项挂载时记下的值**，**不会重新求值** `init`。
因此 `init` 依赖异步数据（如先拉授权范围再给默认值）时，重置结果取决于表单项挂载那一刻数据是否已到；需要「重置到最新默认值」时，在数据到达后换一个 `list` 引用（`ListLayout` 会按新 `list` 重新生成数据），或在 `beforeSearch`（type 为 `"reset"`）里自行写回。
重置会改变项的值，因此会触发 `beLink`；重置后发出的 `search` 不经 `validate`。

## 表单项间距（主题变量，ib9xvw）

表单项下间距由主题变量 `--dc-core-form-item-gap` 控制（随密度档 12 / 18 / 26px，对应主题配置 `formItemGap`）。要改间距**在容器上设变量**，如 `.my-row { --dc-core-form-item-gap: 0px }`；[MUST NOT] 直接覆盖 `.el-form-item { margin-bottom }`——组件内的作用域规则更具体，覆盖不生效且无提示。完整 `--dc-core-*` 变量表见 forge-core `src/hooks/docs/README.md`「主题 CSS 变量」。

## 反模式 / 注意

- **用 `#default` 插自定义按钮**：默认槽被内置操作区占用，不会渲染——自定义操作走 expose 的 trigger 方法，或交给 ListLayout / 外层编排
- **`@search` 后手工再并 staticQuery**：载荷已含静态参数，再拼一次会重复
- **class 定向落点**：`inheritAttrs: false` + attrs 显式转发内层 FormMain——消费方 class 落在内层 ElForm，而非 `.form-search` 根（WatchSize 包裹）；定向样式按实际落点写选择器
- **窄栏场景改 layout 硬撑**：`compact`（或 `layoutByContainer`）走容器断点几何，与 ElCol 的视口响应式不同源——窄栏挤崩场景优先容器断点系，而非给单项 layout 写死 span

## 关联

- 表单族：`FormMain`（底座，本组件为其搜索前缀）、`FormSubmitPanel` / `FormSubmitBtn`（提交面）、`FormItemNestForm` / `FormItemNestFormList`（嵌套）
- 组合页：`ListLayout`（内部即「FormSearch + TableMain」，搜索侧 props 双子扁平化；`staticQuery` 被扁平提升为直属 prop，禁放 formSearchProps 内）
- 类型：`FormSearchSearchType` = `"search" \| "reset" \| FormItemSubmitType`；`FormSearchInstance<PO, SO>`
- 范式页：`apps/reference/src/pages/nav/menu/showcase/`、`pages/layout/list-layout/guide/`

> 目录迁移：实现与配套收纳到 `components/form/form-search`，包根 API 与演示能力保持。

## bridge 事件

| 事件            | 触发时机                       | 载荷                                               |
| --------------- | ------------------------------ | -------------------------------------------------- |
| `search`        | 查询/字段提交入口，validate 前 | `{ type }`（search / change / enter 等原提交类型） |
| `search-reset`  | 重置入口，resetFields 前       | 无                                                 |
| `search-toggle` | 展开/收起状态实际改变后        | `{ collapsed: boolean }`                           |

程序 triggerSearch/triggerReset/toggleCollapse 同样覆盖；初始化及重复设置相同折叠值不发。重置只发 search-reset，不额外发 search；业务 search emit 仍携带 query 与 reset。查询意图不等于校验或业务成功，原方法返回与错误传播不变。

复用 core `useBridgeReport`；无订阅且 signal 镜像关闭时不求值 data thunk，不新增监听或定时任务。

## B 包迁移

本件实现及配套测试/类型归属 `@done-coding/forge-form`；公共桶以 package.json exports 为准。共享注入契约由 forge-core 定义。
