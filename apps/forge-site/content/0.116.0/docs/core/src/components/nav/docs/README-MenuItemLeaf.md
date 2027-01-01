# MenuItemLeaf 内部 API

> `MenuItemLeaf` 是 `@done-coding/forge` 的内部组件，没有单独导出，不能直接引入。

## API

接收 `menu: RouteMetaResolveRaw`。显示 `menu.menuTitle`（缺省回落 `menu.title`），标题区单行省略、`title` 属性为全文，徽标用 `BadgeMark` 的 `inline` 档排在文字后、始终完整（同 MenuTree「长文案」）。普通项交给 Element Plus select；`menuTarget: "_blank"` 不传 index，沿用 routerOpenInNewTab，当前路由与高亮保持。点击经族内私有 report 委托向 MenuTree 报一次 `menu-select {path}`，不额外 emit select，不独立声明另一套事件。失活/卸载不采集。委托键只供族内使用，不增加公开注入契约。
