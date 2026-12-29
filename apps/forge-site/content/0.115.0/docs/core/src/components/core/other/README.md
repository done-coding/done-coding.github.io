# core/other 组件目录

> 安装包：`@done-coding/forge`

| 组件             | 文档组 | 源码 / 既有 API 文档                                                                                            |
| ---------------- | ------ | --------------------------------------------------------------------------------------------------------------- |
| AutoRefresh      | 其他   | 源码 · [API](./auto-refresh/docs/README-AutoRefresh.md)                       |
| AutoRefreshGroup | 其他   | 源码 · [API](./auto-refresh-group/docs/README-AutoRefreshGroup.md) |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶子路径由 package.json exports 显式列出。

AutoRefresh 报告自动刷新开关；AutoRefreshGroup 仅报告手动 refresh，不把定时回调当作手动刷新。

## 无障碍语义

AutoRefresh 的开关/间隔输入、AutoRefreshGroup 手动刷新提供明确可访问名称，既有 attrs 转发规则不变。
