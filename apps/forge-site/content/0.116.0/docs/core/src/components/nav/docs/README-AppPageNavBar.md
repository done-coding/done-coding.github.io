# AppPageNavBar API

> `AppPageNavBar` 是 `@done-coding/forge` 的内部组件，没有单独导出，不能直接引入。

- props：`title?: string`、`back?: () => void`、`moreOptions?: AppPageNavBarMoreOption[]`、`onMoreSelect?: (item: AppPageNavBarMoreOption) => void`、`onMore?: () => void`、`keylinePx: string`、`flush?: { top: boolean; left: boolean; right: boolean }`。
- event：`titleBox(el: HTMLElement | undefined)`，供 AppPage 标题位回写。
- slots：`navTitle`（title）、`more`、`tabbar`，以组件模板为准。
- `AppPageNavBarMoreOption`：`label: string`、`value: string | number`。协议定义在 nav 的 `app-page-nav-bar/types.ts`；pro 只消费并兼容转出，包根类型名称与形状不变。

## 无障碍语义

更多触发区（菜单与直接回调）均带名称，跟随语言包（中文为“更多操作”）；菜单项与键盘协议不变。
