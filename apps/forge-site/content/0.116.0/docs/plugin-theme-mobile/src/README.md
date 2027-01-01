# `forge-plugin-theme-mobile` —— 手机宽度布局主题插件（族级文档）

> 安装包：`@done-coding/forge-plugin-theme-mobile`
>
> 文中的 `bridge`（示例里也叫 `appCoreBridge`）是应用用 `createCoreBridge` 创建的实例，不是包的导出，见[应用搭建](../../guide/app-setup.md)。

## 定位

名称里的 mobile 指窄屏模式，按视口宽度判断（`< 768px`），不识别设备类型；平板竖屏、窄浏览器窗口同样生效。

给 forge 应用加一套**手机宽度的面层**：同一套应用配置（路由、菜单、bridge）不变，
视口进入手机宽度时，外壳换成「顶部页头 + 贴视口底的一级导航 TabBar」；回到桌面宽度时，
交还给原风格自己的外壳（没有自供外壳的风格即经典布局），行为与没装本包时一致。

机制只用 core 的公开接口：主题外壳通道（`CoreThemePresetLayout.shell` → `AppLayout` 读
`themeLayout.shell`）与确认形态改写键 `ACTION_CONFIRM_MODE_OVERRIDE`，**不改** `AppLayout` 内置外壳。

依赖方向 **theme-mobile → forge 公共聚合 → core 单向**。

## 快速上手

```ts
import { themeMobilePlugin } from "@done-coding/forge-plugin-theme-mobile";
import "@done-coding/forge-plugin-theme-mobile/style.css";
import soft from "@done-coding/forge-plugin-theme/assets/soft";

// 代替 themePlugin：注册的每个风格都自动套上手机布局，bridge 自带的 default 也一起套上。
appCoreBridge.use(themeMobilePlugin, { themes: [soft], activate: "soft" });
```

只想要手机布局、色板用自己的：

```ts
appCoreBridge.use(themeMobilePlugin, {
  themes: [
    { id: "brand", label: "品牌色", config: { light: myLight, dark: myDark } },
  ],
  activate: "brand",
});
```

已经用 `themePlugin` 注册风格的应用，也可以只换清单：

```ts
import { withMobileLayout } from "@done-coding/forge-plugin-theme-mobile";
appCoreBridge.use(themePlugin, {
  themes: presets.map((p) => withMobileLayout(p)),
});
```

样式需宿主显式引入 `style.css`（库构建 CSS 与 JS 分离）；不引则 TabBar 无样式、页头收窄不生效。

## 手机布局与主题色分开选

core 的主题预设把色板（`config`）与布局（`layout`）放在同一个预设里，
**风格切换 = 色板与布局一起换**。本包选择「把任意预设套上手机布局」的函数形态：

- `withMobileLayout(preset)` 只改 `layout.shell`（换成响应式外壳），`config`、`label`、
  `density`、生命周期钩子原样保留；原预设自带的外壳在桌面宽度下继续使用。
- `themeMobilePlugin` 对 `themes` 清单逐个套用，并把 bridge 自带的 `default` 也重新注册为带手机布局的版本。

选这种形态的理由：

- 色板可以是任一已有风格，也可以是使用方自己的 `config`，无需复制外壳代码；
- 清单里每个风格都带手机布局，**用户在下拉里换色不会丢掉手机布局**（先例中「切到不带 shell 的预设静默回到经典布局」的坑在设计上消掉）；
- 不需要 core 增加「布局与色板分离」的新接口（那属于 core 公开接口变更）。

没有经过本包的风格（例如之后另由别的插件注册的风格）切过去仍会回到它自己的外壳，这是 core 的既有语义；要覆盖它们，注册时同样经 `withMobileLayout` 包一层。

## 布局档位（provide / inject）

档位类型 `LayoutTier = "mobile" | "desktop"`。取值优先级：

1. 组件或调用处的**显式参数**（`useLayoutTier(explicit)` 的 `explicit`）；
2. 上层 **provide** 的档位（`provideLayoutTier(value)`，或外壳自动 provide 的档位）；
3. 都没有时按**视口**判：视口宽 `< 768px`（core 断点 `xs`）为 `mobile`，否则 `desktop`。

```ts
// 应用根（App.vue setup）：显式把整个应用钉在手机档（不写参数则按视口自动）
provideLayoutTier("mobile");

// 任意下层组件
const tier = useLayoutTier(); // 取上层 provide 的值
const tierForThis = useLayoutTier(() => props.tier); // 组件显式参数优先
```

外壳本身就按上述规则取档位，并把结果 provide 给它下面的所有页面，所以应用不写
`provideLayoutTier` 时，页面里 `useLayoutTier()` 拿到的就是外壳当前用的档位。

**与已有显式参数的关系**：`FormSearch` / `ListLayout` 的 `compact` 与 `forge-kit-agent`
`AiDialogueWrap` 的设备档**不自动读取**本档位。它们在 core / kit 包里，
自动读取需要 core 认识本包的注入键（违反依赖方向）或在 core 新增公开注入点（公开接口变更）。
现阶段由使用方显式接：

```vue
<FormSearch :compact="tier === 'mobile'" … />
<AiDialogueWrap :device="tier" … />
```

## 外壳在手机档做的事

- 一级导航：`AppLayout` 给外壳的完整菜单树 `menus` 的第一层（`menuShow` 为真）渲染为贴视口底的 TabBar；
  当前项（当前路由所在的一级模块）高亮。
- 子菜单浮层（参照公众号菜单，由 Element Plus `ElPopover` 承载）：
  - 没有可见子菜单的项，点击直接跳到该项路径。
  - 有可见子菜单的项带 `≡` 标记，点击只在它上方弹出子菜单浮层，不跳转；小三角、定位、贴边翻转与点外面收起都由 ElPopover 提供。
  - 浮层宽度不小于来源项、最宽 80vw（只在真放不下时才省略），贴边时与屏幕留 8px；不加遮罩；列表超高时在浮层内滚动。
  - 二级菜单逐行列出；更深的层级铺平进同一浮层，以二级项标题作分组小标题（不可点），下面列出其下所有末级菜单。
  - 收起：再点同一项、点浮层外任意处、选中某一项（随即跳转）、路由变化。不支持 Esc 收起（ElPopover 未提供，不额外手写）。
  - 当前页所在的末级菜单在浮层里高亮。
- 不渲染左侧栏与右侧补充区；页脚位给空组件（TabBar 已占底边）。
- 内容底部留高：`APP_LAYOUT_VIEWPORT_CONFIG.paddingBottom` 加上 TabBar 高度（同一常量
  `THEME_MOBILE_TAB_BAR_HEIGHT` 喂 CSS 与留高），内容最后一屏不被盖住。
- 左右对称：路由仍声明有侧栏时，内容左边距会多出「侧栏宽 + 外圈间距」；外壳把侧栏宽
  临时设为负的外圈间距抵消，左右回到同一档模块间距。
- 页头不挤压：`html.dc-theme-mobile` 下品牌区单行省略、右侧控件不换行、风格下拉收窄。
- 弹层贴底弹出（纯样式，作用域 `html.dc-theme-mobile .dc-confirm-modal`）：凡经 forge `ModalConfirm` 的弹窗与左右抽屉
  （页面弹窗、表单弹窗、列表详情抽屉等）都占满屏宽、贴视口底、上圆角、从下滑入，底部按钮等宽；`fullscreen` 弹窗与从上弹出的抽屉不动。
  系统开了「减少动态效果」时不滑动。
- 分页条（`TableMain`）换行显示：总数与每页条数一行，箭头与页码整组一行，收起「前往」。列表仍是分页，不自动换成上拉加载。
- 输入框、文本域、下拉框字号 16px：iPhone 点进更小字号的输入框会自动放大整页。另以 `touch-action: manipulation` 去掉双击放大；双指缩放保留。
- 确认框改走弹窗：外壳 provide core 的 `ACTION_CONFIRM_MODE_OVERRIDE`，手机档把就近气泡（`popconfirm`）换成
  `messageConfirm`，于是同样贴底弹出；离开手机档自动还原。业务的 `confirmConfig` 不用改。
- 离开手机档（视口变宽、外壳卸载）时，上述 bridge 配置恢复为进入前的值；
  风格切换后 core 会先复位布局配置，外壳随后按新风格重新套用。

## 先例中的坑如何处理

| 先例中的坑                                              | 本包的处理                                                                          |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 切到不带 shell 的预设静默回到经典布局                   | 插件把清单内所有风格与 `default` 都套上手机布局                                     |
| layout 复位是一级浅合并，只加在一套预设上的键会粘到后面 | 本包不在预设 `layout` 里加任何新键，运行期改动都在外壳里成对恢复                    |
| 注册不等于激活                                          | 插件选项 `activate` 显式激活；不给时当前风格若是 `default` 也已带手机布局           |
| shell 的 props 要与 `AppShellProps` 逐字段对齐          | 响应式外壳不声明 props，整组透传给手机外壳或原外壳；手机外壳按 `AppShellProps` 声明 |
| fixed 的 TabBar 要配视口底部留高                        | 留高与 TabBar 高同源一个常量，进出手机档成对设置与恢复                              |

## API

| 导出                                    | 说明                                                                                                                                                                                    |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `themeMobilePlugin`                     | bridge 插件。选项 `ThemeMobilePluginOptions`：`themes?`（要注册的风格清单，逐个套手机布局）、`activate?`（安装后激活的风格 id）、`wrapDefault?`（是否把 `default` 也套上，缺省 `true`） |
| `withMobileLayout(preset)`              | 返回套上手机布局的新预设，不改原对象                                                                                                                                                    |
| `createThemeMobileShell(desktopShell?)` | 返回响应式外壳组件（手机档用手机外壳，桌面档用 `desktopShell`，缺省经典外壳）；同一 `desktopShell` 返回同一组件引用                                                                     |
| `provideLayoutTier(value?)`             | 在当前组件向下 provide 档位；`value` 缺省时按视口自动，返回只读档位                                                                                                                     |
| `useLayoutTier(explicit?)`              | 取档位：显式参数 › 上层 provide › 视口                                                                                                                                                  |
| `THEME_MOBILE_LAYOUT_TIER_KEY`          | 档位注入键（`Symbol.for("<包名>:LAYOUT_TIER_KEY")`）                                                                                                                                    |
| `THEME_MOBILE_TAB_BAR_HEIGHT`           | TabBar 高度（px），同时用于内容底部留高                                                                                                                                                 |
| 类型                                    | `LayoutTier`、`ThemeMobilePluginOptions`                                                                                                                                                |

## 支持的宽度

- 360px 及以上正式支持；320px 保底（可读、可点、整页不横向滚动）；更窄不支持。
- 底部导航每项最窄 56px，360px 完整放 6 项、320px 放 5 项，超出时横向滑动。一级菜单建议不超过 5 项。

## 已知限制

- 手机档判据只看视口宽（`< 768px`）；容器宽、横竖屏不单独处理。
- 路由显式 `meta.layout.sidebar: false` 的页面不需要左右抵消，外壳仍按 `showSidebar` 判断；
  路由显式要求 aside 的页面在手机档不渲染 aside。
- 不经 `ModalConfirm` 的弹层不会贴底：应用直接写的 `ElDialog` / `ElDrawer` / `ElMessageBox`、表格导出面板、视频预览。
- 挂在应用级弹窗架子（`shelf: "app"`、`globalModalConfig`）里的内容位于外壳之外，其中的确认框仍是就近气泡；弹窗本身照常贴底。
- 不支持下滑手势关闭；关闭靠按钮、右上角叉和点遮罩。
