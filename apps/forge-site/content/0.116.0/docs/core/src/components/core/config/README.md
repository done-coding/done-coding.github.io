# core/config 组件目录

> 安装包：`@done-coding/forge`

| 组件      | 文档组 | 源码 / 既有 API 文档                                                              |
| --------- | ------ | --------------------------------------------------------------------------------- |
| AppLocale | 配置   | 源码 · [API](./app-locale/docs/README-AppLocale.md) |
| AppTheme  | 配置   | 源码 · [API](./app-theme/docs/README-AppTheme.md)     |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶子路径由 package.json exports 显式列出。

## 无障碍语义（收窄版 B）

AppTheme 仅补风格选择器和模式组名称；图标单项保持原 DOM/样式，名称缺口按收窄版 B 限定放行。
