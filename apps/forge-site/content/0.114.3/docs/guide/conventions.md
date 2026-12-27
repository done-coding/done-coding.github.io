# 写法约定：在 forge 应用里写代码的几条规矩

> 随 `@done-coding/forge` 发布（`node_modules/@done-coding/forge/docs/conventions.md`）。写任何页面、组件或样式之前先读本文；页面怎么组织见 [页面指南](./page-guide.md)，应用外壳怎么搭见 [应用搭建](./app-setup.md)，独立 kit 与插件怎么选见 [kit 与插件选型](./kits.md)。

这几条不遵守也能跑，但会让主题切换、亮暗、权限、埋点在你的页面上失灵。

写列表、表单、弹窗先照抄 [整页范例](./recipes.md)。范例没写到的再查属性与类型：`@done-coding/forge` 只做转出，声明在同版的实现包 `forge-core`、`forge-form`、`forge-data`、`forge-nav`、`forge-feedback`、`forge-compose`（页面级组件与 `AppLayout` 在这里）的 `types/` 里。它们与 forge 装在同一层，pnpm 项目里这样定位：

```bash
ls "$(dirname "$(realpath node_modules/@done-coding/forge)")"
```

## 1. 按钮一律 `ActionBtn`

```vue
<ActionBtn type="primary" :onClick="save">保存</ActionBtn>
```

- `ActionBtn` 是 `ElButton` 的超集：Element Plus 按钮的属性全都能传，另有确认框（`confirmConfig`）、点击前钩子（`beforeOpen`）、权限与徽标。
- 提交类按钮让 `onClick` 返回 Promise（写成 `async`），加载态自动接管；不要自己维护 `loading` 状态再传 `:loading`，传了也会被忽略。
- 表格操作列、工具条里的一排按钮写成配置（`ActionBtnGroup`，或页面级组件的 `leftExtraButtons` / `rightExtraButtons`），不在模板里堆按钮。
- 只有 `ActionBtn` 确实不覆盖的特例才用 `ElButton`；不要用原生 `<button>`。

## 2. 颜色只用主题变量

样式里引用颜色、阴影、边框、圆角，只用两类 CSS 变量：

1. `--dc-core-*`：forge 主题注入，随风格切换与亮暗同时变。**优先用这一类。**
2. `--el-*`：Element Plus 的变量，随亮暗变。只在 `--dc-core-*` 没有对应项时用。

| 用途         | 变量                                                                                                                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 主色与语义色 | `--dc-core-primary-color`、`--dc-core-success-color`、`--dc-core-warning-color`、`--dc-core-danger-color`、`--dc-core-info-color`；色阶加后缀 `-light-3` / `-light-5` / `-light-7` / `-light-8` / `-light-9` / `-dark-2` |
| 文字         | `--dc-core-base-color`；次要文字退用 `--el-text-color-secondary`                                                                                                                                                         |
| 背景         | 面 `--dc-core-body-color`，底 `--dc-core-ground`，抬升面（卡片、浮层）`--dc-core-surface`                                                                                                                                |
| 边框         | `--dc-core-border-color`；浅边框退用 `--el-border-color-lighter`                                                                                                                                                         |
| 圆角、阴影   | `--dc-core-radius`、`--dc-core-shadow`；轻阴影退用 `--el-box-shadow-lighter`                                                                                                                                             |

- 不要自造颜色变量（如 `--my-card-bg`）：它不在主题的两套注入里，切风格、切亮暗都不会变。
- 不要写死颜色字面量（`#fff`、`rgba(0,0,0,.1)`）。
- 组件属性里显式给的颜色（如某个组件的 `color` 属性）是使用方的固定值，可以直接写，但它不会跟主题走。

## 3. 主题与亮暗只经 bridge

- 当前风格、是否暗色、切换方法都在 bridge 上：`bridge.themeStyle`、`bridge.themeIsDark`、`bridge.theme.setStyle()`、`bridge.theme.setDark()`；组件里读 `appStore.isDarkTheme` 也可以。
- 不要另建一份「当前主题」「是否暗色」的状态（`ref`、store、`localStorage`）：bridge 已经持久化，并负责给 `<html>` 加 `dark` 类与注入变量，自建的一份会和它分家。
- 顶栏的风格与亮暗切换用内置的 `AppTheme`（`AppLayout` 顶栏自带），不用自己写下拉。
- 要更多风格，装 `@done-coding/forge-plugin-theme` 注册，见 [kit 与插件选型](./kits.md)。

## 4. 页面用配置组合函数加薄页面文件

一页一份 `config.tsx`（导出 `use<页面>Config()`，返回值加 `satisfies` 对应的属性类型）加一个只做 `v-bind` 与插槽的 `Index.vue`。三个页面级组件怎么选、各有哪些空间与插槽见 [页面指南](./page-guide.md)。

## 5. 表单项用 `swiftFormItemConfig`

表单项不手写 `extra`、不手写校验结构：`swiftFormItemConfig` 生成一项，必填写 `required`，改提示时在后面写 `rules` 覆盖。应用启动时调一次 `setFormComponentType()` 让表单项按登记的组件推断类型。细节见页面指南「表单项」。

## 6. 弹窗登记，不在页面里散写

- 全局弹窗（多个页面、或请求拦截器等非组件代码都要拉起的）放 `src/modals/` 登记，增广 `ModalShelfMap`，用 `useGlobalModalOpen()` 拉起。
- 只在一页里用的弹窗写进页面级组件的 `modals` 属性。
- 细节见页面指南「弹窗」。

## 7. 自检

交付前对着本节过一遍：

- 搜 `ElButton`、`<button`：除确有理由的特例外应为零。
- 搜 `var(--`：只出现 `--dc-core-*` 与 `--el-*`；搜 `#` 开头的颜色与 `rgb(`：样式里应为零。
- 搜 `isDark`、`theme`：没有自己声明的主题状态。
- 开发环境在浏览器控制台运行 `window.__FORGE__.page()`：`nodes` 里是你选的页面级组件，插槽与属性和你写的一致。
