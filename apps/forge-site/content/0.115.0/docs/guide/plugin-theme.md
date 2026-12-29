# @done-coding/forge-plugin-theme

主题资产与布局插件，通过 forge bridge 注册主题。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合。

## 安装与使用

```bash
pnpm add @done-coding/forge-plugin-theme @done-coding/forge
```

```ts
import { themePlugin } from "@done-coding/forge-plugin-theme";
import soft from "@done-coding/forge-plugin-theme/assets/soft";

// appCoreBridge 为应用已创建的 forge bridge。
appCoreBridge.use(themePlugin, { themes: [soft] });
```

主题由 bridge 的 `theme.setStyle()` / `theme.setDark()` 切换。应用引入 `@done-coding/forge/style.css`。

- 注册后顶栏 `AppTheme` 自动出现风格下拉，风格资产从 `@done-coding/forge-plugin-theme/assets/<名字>` 引入。
- `default` 风格就是应用自己在 `APP_THEME_CONFIG` 里给的颜色，始终存在、不能注销。
- 用户选过的风格与亮暗由 bridge 记住，下次打开恢复；切换和读取都经 bridge（如 `bridge.themeIsDark`），不要自建主题状态。

## 国际化

界面文案内置中文，不配置就是中文。切成英文时，把本包的英文包并进传给 `ElConfigProvider` 的语言对象（命名空间 `dcPluginTheme`）：

```ts
import elEn from "element-plus/es/locale/lang/en";
import themeEn from "@done-coding/forge-plugin-theme/locale/en";

const locale = { ...elEn, ...themeEn }; // 同时用了 @done-coding/forge 的话，把它的 locale/en 也并进来
```

改词以 `@done-coding/forge-plugin-theme/locale/zh-cn` 为底本覆盖对应的键，缺的词回落内置中文。开发期警告与报错保持中文。

语言包里含全部内置主题的展示名，主题下拉里的名字跟随语言；用同一个 id 注册过自己的展示名时以应用的为准。

## 消费边界

宿主须满足以下 peer 要求：

| 包                        | 范围       |
| ------------------------- | ---------- |
| `@done-coding/forge`      | 与本包同版 |
| `@element-plus/icons-vue` | `^2.3.1`   |
| `element-plus`            | `^2.7.0`   |
| `vue`                     | `^3.4.0`   |

文档与完整 API：[使用文档](https://done-coding.github.io/forge/)。

MIT，Copyright (c) JustSoSu。完整许可见本包 LICENSE。

