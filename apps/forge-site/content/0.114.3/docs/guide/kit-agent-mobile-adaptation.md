# forge-agent 移动端适配 · 消费方接入指南

> 适用：`@done-coding/forge-kit-agent` 的对话组件（`AiDialogue` / `AiDialogueWrap` / `AiDialogueGroup` / `AiMessageList`）。
> 结论先行：**布局/输入档切换由组件内部 JS hook 自驱，消费方零必填 CSS、无需声明任何选择器**。你只需做一件系统约定的事——给 app 加 viewport meta。

## 1. 你唯一要做的事：viewport meta（系统约定，非布局前提）

在你的 app 入口 HTML 加（或等价框架配置）：

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0, viewport-fit=cover"
/>
```

- `viewport-fit=cover`：**必需**——让 `env(safe-area-inset-*)` 生效，forge-agent 才能避开刘海/圆角/底部 Home 条。不加则安全区 token 退化为 `0px`（不报错，但刘海机型可能被系统 UI 压住）。
- 这是 **app 级职责**（平台不代你注入 meta），属"安全区/键盘的系统约定"，**不是**布局适配的前提——布局适配（全屏/密度/形态）由组件内 JS 自带，与本 meta 无关。

### 可选：键盘行为（interactive-widget）

```html
<meta name="viewport" content="..., interactive-widget=resizes-content" />
```

- 设 `resizes-content` 时，软键盘弹起会**收缩 layout viewport**，forge-agent 的键盘避让 hook 会自动检测到该模式并**把 JS inset 置 0**（避免双重避让）。
- 不设（默认 `resizes-visual`）时，forge-agent 用 `visualViewport` 自算 `--dc-agent-keyboard-inset` 把输入栏顶到键盘之上。
- 两种都 work，**你不需要为此写任何代码**——仅是告知二者与 forge-agent 的 JS inset 互斥。

## 2. 你不需要做的事

- ❌ 不需要写任何 `@media` / `@container` 媒体查询。
- ❌ 不需要声明任何 CSS 变量、选择器、密度 class。
- ❌ 不需要手动调用密度 hook——`AiDialogueWrap` 内部已接 `useAgentUiDensity` + `useKeyboardInset`。
- ❌ 不需要为移动端单独打包/分支组件。

组件挂载后自动：按 UA 判设备（iPhone/iPad/Android/HarmonyOS）→ 移动端在 forge-agent 根节点设**局部** scoped-rem（不碰你页面的 `<html>` font-size、不污染宿主 `rem`）→ 全屏贴边 + 密度缩放 + 触摸目标 ≥44px + hover 降级 + 安全区/键盘避让。

## 3. 可选 override：`density` prop

默认 `auto`（按 UA 判设备）。需要强制档（受控场景 / 异常 UA / 你自己的设备判定）时：

```vue
<AiDialogueWrap :density="'mobile'" />
<!-- 'auto' | 'mobile' | 'desktop'，响应式可切 -->
```

- `auto`：UA 自动判定（默认，推荐）。
- `mobile`：强制移动档（全屏 + scoped-rem）。
- `desktop`：强制 PC 档（浮卡 clamp(400~1000)）。
- DevTools 设备模拟（UA 被改成 iPhone/Android）→ 自动判移动，是**预期行为**。

## 4. 边界与已知约束

- **scoped-rem 等比缩放含正文**：移动端 forge-agent 内部字号/间距随视口等比；iPad/横屏有独立 cap 防过大（`REM_CAP={phone:43,ipad:52}`，`agentRemPx=clamp(16,宽/10,cap)`）。
- **单例假设**：当前按"单例对话浮层"场景设计；同页多个独立 `AiMessageList` 实例需各异密度的多实例场景暂未覆盖（另起任务）。
- **一次 FOUC**：首帧默认 PC 档、mounted 后 JS 设移动档；对话浮层通常用户主动唤起后出现（唤起时 JS 已就绪），一般无可见闪烁。
- **不考虑 SSR**。
- **第三方 element-plus 跟随**：`--el-*` 的桥接全部收口在 `useAiModuleTheme`（theme.ts），组件/消费方只认 `--dc-agent-*`；你**无需也不应**直接设置 `--el-*`。

## 5. 验收口径（你接入后自检）

- 手机竖/横屏：对话面板全屏、无横向溢出（`document.documentElement.scrollWidth <= window.innerWidth`）。
- 输入框聚焦弹键盘：输入栏顶到键盘之上、不被遮挡。
- 复制等操作钮：触摸可点（≥44px）、列表项操作条常显（非 hover-only）。
- 刘海机型：标题/内容/输入栏不被状态栏与 Home 条压住。
- 你的页面其它 `rem` 元素与 element-plus 组件：**不受 forge-agent 影响**（scoped 隔离）。
