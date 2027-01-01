# vite（构建期插件）

> 安装包：`@done-coding/forge`
>
> 文中的 `bridge`（示例里也叫 `appCoreBridge`）是应用用 `createCoreBridge` 创建的实例，不是包的导出，见[应用搭建](../../../guide/app-setup.md)。

## 定位

- **开屏**（`splashPlugin`）：在 `index.html` 的空挂载容器（`<div id="app"></div>`）里放一个纯图标的开屏动画。脚本包下载、语言包加载完成前首屏就不是白屏；应用挂载时 Vue 清空容器，开屏随之消失。
- 可选：不接入时什么都不发生。

## 快速上手

```ts
// vite.config.ts
import { defineConfig, loadEnv } from "vite";
import { splashPlugin } from "@done-coding/forge/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    plugins: [
      // namespace 与应用传给 bridge 的 APP_CACHE_CONFIG.namespace 是同一个值
      splashPlugin({ namespace: env.VITE_CACHE_NAMESPACE }),
    ],
  };
});
```

## 能力边界

- **亮暗**：开屏前的内联脚本读 `localStorage["<namespace>/dc-core-theme"]`（bridge 记住的配色模式）。记住的是亮色或暗色就用它；记住「跟随系统」时看浏览器的 `prefers-color-scheme`；没有记录或读取失败时按 `defaultMode`（缺省 `"light"`，与 bridge 的 `defaultThemeMode` 缺省一致；为 `"system"` 时同样看浏览器）。结果写在 `<html data-dc-splash="light|dark">`，只有开屏样式读它，挂载后留着无副作用。
- **不放文字**：只有图标，不涉及语言。
- **减少动态效果**：图标先淡入、再缓慢呼吸；系统开了「减少动态效果」（`prefers-reduced-motion: reduce`）时静止。
- **不拖延挂载**：开屏不监听任何事件、不设定时器，应用什么时候挂载它就什么时候消失。
- **只动空容器**：页面里找不到空的挂载容器（如容器里已写了内容）时原样不动；多个 html 入口各自注入。
- **颜色**：开屏在主题变量注入之前显示，取不到 `--dc-core-*` / `--el-*`，所以用字面量，缺省取 Element Plus 默认亮暗的面色与次要文字色；应用主题底色不同时用 `light` / `dark` 传自己的值。
- 体积约 1.3 KB（样式、脚本与默认图标合计，未压缩）。

## API

### `splashPlugin(options: SplashOptions): SplashVitePlugin`

返回 Vite 插件（结构上兼容 Vite 的 `Plugin`，本包不依赖 vite 的类型）。创建时校验选项：缺 `namespace` 或 `defaultMode` 取值不对直接报错。

### `splashTransformHtml(html: string, options: SplashOptions): string`

插件内部用的纯函数，把开屏注入一段 html 并返回；不经 Vite 时也可直接调用。

### `SplashOptions`

| 字段           | 类型                                                             | 默认                       | 说明                                                                 |
| -------------- | ---------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------- |
| `namespace`    | `string`（必填）                                                 | —                          | 应用传给 bridge 的 `APP_CACHE_CONFIG.namespace`                      |
| `defaultMode?` | `"light" \| "dark" \| "system"`                                  | `"light"`                  | 没有记录时的亮暗；应用给 bridge 配了 `defaultThemeMode` 时传同一个值 |
| `icon?`        | `string`                                                         | 中性标记（圆角方框加圆点） | 图标 markup（如一段 SVG），原样插入；用 `currentColor` 即跟随图标色  |
| `appId?`       | `string`                                                         | `"app"`                    | 挂载容器的 id                                                        |
| `light?`       | `SplashColors`（`{ background?: string; foreground?: string }`） | `#ffffff` / `#909399`      | 亮色下的底色与图标色                                                 |
| `dark?`        | `SplashColors`                                                   | `#141414` / `#a3a6ad`      | 暗色下的底色与图标色                                                 |

`icon`、颜色与 `appId` 是构建期的应用配置，原样写进 html，不做转义。

### 类名

开屏根 `.dc-splash`、图标盒 `.dc-splash__icon`（56px）。要改尺寸或位置时在应用样式里覆盖。
