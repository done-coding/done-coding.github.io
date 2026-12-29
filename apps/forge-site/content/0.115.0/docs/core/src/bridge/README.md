# bridge 模块（接线中枢）

> 安装包：`@done-coding/forge`

`createCoreBridge(options)` 产出 `CoreBridge` 单例——认证 / 布局 / 主题 / 徽标 / 路由派生的总接线口，经 `app.use(bridge)` 全局注入（`CORE_BRIDGE_KEY`）。

> 详情见 [docs/README.md](./docs/README.md)（导出面 / 接线范式 / 认证与请求接线）

## 持久化依赖边界

bridge.useState及主题/布局缓存使用现有storage与watch；不依赖pinia-plugin-persistedstate。应用继续createPinia并使用原store工厂，无需空注册插件；业务自定义persist store的插件由应用管理。dev.1仅清理未使用强制peer，不改cache key、存储或恢复行为。

## 可选行为端口

`createBehaviorPort` / `useBehaviorPort` 将核实过的用户意图事件转换为带页面、主体、会话、实验分组的记录；由应用提供 `send`。未接入不订阅、不联网、不持久化。API、逐事件分类与已知限制见 [行为端口](./docs/README-BehaviorPort.md)。
