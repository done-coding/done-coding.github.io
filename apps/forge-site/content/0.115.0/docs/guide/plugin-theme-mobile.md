# @done-coding/forge-plugin-theme-mobile

手机宽度布局主题插件：同一套应用配置在手机宽度下换成「页头 + 底部一级导航」的面层，桌面宽度保持原风格。

名称里的 mobile 指窄屏模式（与 Ant Design ProLayout `isMobile`、vue-element-admin `device: "mobile"` 同义），按视口宽度判断，平板竖屏、窄浏览器窗口同样生效。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合。

## 安装与使用

```bash
pnpm add @done-coding/forge-plugin-theme-mobile @done-coding/forge
```

```ts
import { themeMobilePlugin } from "@done-coding/forge-plugin-theme-mobile";
import "@done-coding/forge-plugin-theme-mobile/style.css";

// appCoreBridge 为应用已创建的 forge bridge；themes 为要注册的风格清单。
appCoreBridge.use(themeMobilePlugin, { themes, activate: "soft" });
```

## 手机宽度下会变什么

| 位置           | 手机宽度（视口 `< 768px`）                                              | 桌面宽度   |
| -------------- | ----------------------------------------------------------------------- | ---------- |
| 导航           | 左侧栏换成贴底的一级导航；有子菜单的项点开浮层                          | 与原来一致 |
| 弹窗、抽屉     | 经 forge 弹窗组件的都贴底弹出、占满屏宽（全屏弹窗与从上弹出的抽屉不动） | 与原来一致 |
| 删除等确认气泡 | 换成贴底的确认弹窗，`confirmConfig` 不用改                              | 与原来一致 |
| 表格分页条     | 分两行显示，收起「前往」                                                | 与原来一致 |
| 页面缩放       | 点输入框、双击都不再放大整页（输入框字号 16px）；双指缩放照常可用       | 与原来一致 |
| 右侧补充区     | 不渲染                                                                  | 与原来一致 |

直接用 `ElDialog` / `ElDrawer` / `ElMessageBox` 写的弹层不会跟着变，改用 `ModalConfirm`、页面的 `modals` 或 `confirmConfig` 即可。

## 支持的宽度

- **360px 及以上**：正式支持。
- **320px**：保底，内容可读、可点，整页不横向滚动。更窄不支持。
- 底部导航每项最窄 56px：360px 能完整放 6 项，320px 放 5 项，超出时横向滑动。**一级菜单建议不超过 5 项**，更多的收进某一项的子菜单。

## 只在手机上用的应用

不想在大屏切回桌面布局，就在 `App.vue` 里把档位钉住：

```ts
import { provideLayoutTier } from "@done-coding/forge-plugin-theme-mobile";
provideLayoutTier("mobile");
```

应用自己有外壳（如空白外壳）时，把它放进风格的 `layout.shell` 再交给插件：手机宽度用本包的外壳，桌面宽度用自己的。

```ts
appCoreBridge.use(themeMobilePlugin, {
  themes: [
    {
      id: "brand",
      label: "品牌色",
      config: { light, dark },
      layout: { shell: BlankShell },
    },
  ],
  activate: "brand",
});
```

登录页等不要导航的页面，不放进 `AppLayout` 即可。

## 首屏

本包压缩后约 5 KB，对首屏影响很小。手机网络慢，建议加上 forge 自带的开屏插件避免白屏，写法见 `@done-coding/forge` 随包文档 `docs/app-setup.md` 的「首屏」一节。

## 布局档位

布局档位经 `provideLayoutTier` / `useLayoutTier` 由上层提供、下层取用，组件显式参数优先。

## 消费边界

| 包                   | 范围       |
| -------------------- | ---------- |
| `@done-coding/forge` | 与本包同版 |
| `element-plus`       | `^2.7.0`   |
| `vue`                | `^3.4.0`   |
| `vue-router`         | `^4.3.0`   |

文档与完整 API：[使用文档](https://done-coding.github.io/forge/)。

MIT，Copyright (c) JustSoSu。完整许可见本包 LICENSE。

