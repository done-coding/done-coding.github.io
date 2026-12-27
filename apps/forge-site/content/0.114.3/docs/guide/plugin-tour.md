# @done-coding/forge-plugin-tour

新手引导与功能导览插件，复用 forge 徽标锚点与说明。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合。

## 安装与使用

```bash
pnpm add @done-coding/forge-plugin-tour @done-coding/forge
```

```ts
import { createTourPlugin } from "@done-coding/forge-plugin-tour";

const tour = createTourPlugin();
// appCoreBridge 为应用已创建的 forge bridge。
appCoreBridge.use(tour);
tour.start();
```

锚点复用 forge 的徽标 key。使用 `start()` / `stop()` 控制导览，`isSeen(key)` / `markSeen(key)` / `reset()` 管理进度。进度使用 bridge storage，默认键为 `tour/seen`，可通过 `storageKey` 配置。

根入口自动引入 driver.js 基础 CSS，`style.css` 为显式兼容出口；两者并用会重复基础样式。主题覆盖在导览启动时注入。driver.js 固定为 1.8.0，随包保留其 MIT 许可；升级时须同步重建 CSS 并验证两种引入方式。

## 国际化

界面文案内置中文，不配置就是中文。切成英文时，把本包的英文包并进传给 `ElConfigProvider` 的语言对象（命名空间 `dcPluginTour`）：

```ts
import elEn from "element-plus/es/locale/lang/en";
import tourEn from "@done-coding/forge-plugin-tour/locale/en";

const locale = { ...elEn, ...tourEn }; // 同时用了 @done-coding/forge 的话，把它的 locale/en 也并进来
```

改词以 `@done-coding/forge-plugin-tour/locale/zh-cn` 为底本覆盖对应的键，缺的词回落内置中文。开发期警告与报错保持中文。

引导按钮文案在每次启动引导时取词；经 `driverConfig` 传了按钮文案的以传的为准。

## 消费边界

宿主须满足以下 peer 要求：

| 包                   | 范围       |
| -------------------- | ---------- |
| `@done-coding/forge` | 与本包同版 |
| `vue`                | `^3.4.0`   |

文档与完整 API：[使用文档](https://done-coding.github.io/forge/)。

MIT，Copyright (c) JustSoSu。完整许可见本包 LICENSE。

