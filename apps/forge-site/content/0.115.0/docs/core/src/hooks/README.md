# hooks 模块

> 安装包：`@done-coding/forge`
>
> 文中的 `bridge`（示例里也叫 `appCoreBridge`）是应用用 `createCoreBridge` 创建的实例，不是包的导出，见[应用搭建](../../../guide/app-setup.md)。

激活态 / 尺寸 / 断点 / 视口高度链 / 主题挂值 / 权限判定等 11 个组合函数，全部经顶层 barrel 导出。

> 详情见 [docs/README.md](./docs/README.md)（hook 清单表 + useActivated 使用范式 + 高度链消费范式）

新增 useBridgeReport：可选注入 core bridge，按事件名约束惰性载荷；没有 bridge 时为空操作。
