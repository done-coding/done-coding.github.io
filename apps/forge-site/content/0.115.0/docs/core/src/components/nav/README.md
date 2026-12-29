# nav 组件目录

> 安装包：`@done-coding/forge`

| 组件            | 文档组 | 源码 / 既有 API 文档                                                                              |
| --------------- | ------ | ------------------------------------------------------------------------------------------------- |
| AppBreadcrumb   | 导航   | 源码 · [API](./app-breadcrumb/docs/README-AppBreadcrumb.md) |
| AppPageNavBar   | 导航   | 源码                                                      |
| TabsHeader      | 导航   | 源码                                                              |
| TabsMain        | 导航   | 源码 · [API](./tabs-main/docs/README-TabsMain.md)                     |
| TabsNaturalFlow | 导航   | 源码                                                                     |
| TabsRefineFlow  | 导航   | 源码                                                     |
| TabsTile        | 导航   | 源码                                                                  |
| MenuItemLeaf    | 导航   | 源码 · [内部 API](./docs/README-MenuItemLeaf.md)                            |
| MenuItemSub     | 导航   | 源码 · [API](./menu-item-sub/docs/README-MenuItemSub.md)       |
| MenuTree        | 导航   | 源码 · [API](./menu-tree/docs/README-MenuTree.md)                     |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶作为包间实现契约由新包 exports 声明，应用根只转出白名单。

AppPageNavBar 的菜单项协议由 nav 自身定义，pro 的 AppLayout 类型入口兼容转出同一类型，nav 不再引用 pro。内部 API 见 [AppPageNavBar](./docs/README-AppPageNavBar.md)。

## 事件

TabsMain 统一 tab-change，MenuTree 统一 menu-select（含 \_blank）；详情见对应组件文档。

## 无障碍语义

AppPageNavBar 更多菜单/回调触发区名称跟随语言包（中文为“更多操作”），键盘触发保持。
