# AppTheme（主题切换器积木）

> 主题切换 UI：bridge.theme 直读直写（架构反转——真相源在 bridge，不经 app store）——顶栏一个图标按钮，下拉里选配色模式与风格。
> 使用场景：AppLayout `#themeSwitcher` 内容锚默认内容；布局插件可复用作 scope.Default。

## 定位

- 架构反转：主题能力在 bridge——AppTheme 经 `inject(APP_LAYOUT_BRIDGE_KEY)` 拿布局桥窄化实例，直读 bridge 主题态、直写 bridge.theme 动作
- **顶栏只占一个图标位**：一个随当前配色模式变化的图标按钮（亮色日、暗色月、跟随系统显示器），点开下拉：上半是配色模式三项（亮色 / 暗色 / 跟随系统），注册了多套风格时下半列出风格；当前项带勾。风格多时下拉限高、可滚动
- 零 props：无对外配置项，行为全由 bridge 态决定

## 快速上手（最小可用）

无 props 可配，挂载即用——经 `#themeSwitcher` 锚由 shell 落位（缺省内容即内置 AppTheme，无需显式引用）。

## 能力边界 / 按需使用

- **配色模式恒有**：亮色 / 暗色 / 跟随系统三项总在下拉里，默认即够用。
- **风格分组条件显示**：仅当「已注册风格 > 1 且 `bridge.showThemeStyleSwitcher !== false`」才出现；只注册一种风格时自动隐藏。`showThemeStyleSwitcher` 只管风格，不影响配色模式。
- **业务覆盖锚内容时需自供等效切换 UI**：自供 `#themeSwitcher` 锚内容即失去默认切换器——须自供等效 UI 且走 bridge 直读直写（真相源在 bridge，[MUST NOT] 自造主题状态）。
- **与语言切换并列**：`#localeSwitcher` 锚的 `AppLocale` 是同样大小的图标按钮，经典布局把两者放在顶栏右侧相邻位置。
- **完整能力演示**（自供 shell）：`apps/reference/src/pages/layout/app-layout/shell/`

## bridge 直读直写语义

| 方向 | 访问                            | 语义                                                                  |
| ---- | ------------------------------- | --------------------------------------------------------------------- |
| 读   | `bridge.themeMode.value`        | 当前亮/暗/系统三态（决定按钮图标与勾选项）                            |
| 读   | `bridge.themeStyle.value`       | 当前风格名                                                            |
| 读   | `bridge.theme.list.value`       | 已注册风格名列表（length > 1 才显示风格分组）                         |
| 读   | `bridge.showThemeStyleSwitcher` | 是否显示风格分组（bridge init 静态选项，缺省 true；配色模式不受此控） |
| 读   | `bridge.theme.labelOf(name)`    | 风格显示名                                                            |
| 写   | `bridge.theme.setMode(mode)`    | 切亮/暗/系统                                                          |
| 写   | `bridge.theme.setStyle(name)`   | 切风格                                                                |

## API

### Props

无

### Emits

无

### Slots

无

### Expose

无

## 反模式 / 注意

- **勿绕过 bridge 自造主题状态**：真相源在 bridge，切换一律 `bridge.theme.setMode` / `bridge.theme.setStyle`，[MUST NOT] 手写类名/样式副作用造成双真相
- 业务无视 themeSwitcher 默认内容时须自供等效切换 UI（声明驱动测试纪律）
- 风格分组显隐受 `showThemeStyleSwitcher` 控制；配色模式不受此控、恒有

## 关联

- 主题能力：`bridge/theme.ts`（createBridgeThemeHook：风格 map + setStyle/setDark + 持久化）
- 落位：AppShell `#themeSwitcher` 锚（scope.Default = 内置 AppTheme；业务可覆盖），AppLayout 5 内容锚之一
- 范式页：`apps/reference/src/pages/layout/app-layout/shell/`

> 目录迁移：本组件及配套归入 `components/config/app-theme`；仅源码位置变化，包根导入、props、slots 与实例契约保持。

## 无障碍语义

触发按钮名为「切换主题」（`aria-label`，随语言）；下拉里两组的组名「配色模式」「主题风格」是不可点选的分组标题，各项带可见文字。
