# AppLocale（语言切换器积木）

> 引入：`import { AppLocale } from "@done-coding/forge";`（安装包 `@done-coding/forge`）

> 语言切换 UI：直读直写 `bridge.locale`。登记了两种以上语言时显示一个地球图标，点开列出各语言；只登记一种或没登记时不渲染任何东西。
> 使用场景：AppLayout `#localeSwitcher` 内容锚的默认内容；布局插件的 shell 经 `scope.Default` 复用。

## 定位

- 只做界面：可选语言、当前语言、切换动作都在 `bridge.locale`（应用在 `createCoreBridge` 的 `locale` 选项里登记），本组件不另存状态。
- 语言对象由应用交给最外层的 `ElConfigProvider`（`:locale="bridge.locale.pack.value"`）；切换后 Element Plus 与 forge 各包的文案一起变。
- 零 props：行为全由 bridge 决定。

## 快速上手（最小可用）

1. 创建 bridge 时登记语言（显式列出每种语言要合并的语言包）：

```ts
const bridge = createCoreBridge({
  // …其余选项
  locale: {
    default: "zh-cn",
    list: [
      {
        name: "zh-cn",
        label: "简体中文",
        // forge 各包中文是内置回落，只需 Element Plus 的中文包
        load: () => [import("element-plus/es/locale/lang/zh-cn")],
      },
      {
        name: "en",
        label: "English",
        load: () => [
          import("element-plus/es/locale/lang/en"),
          import("@done-coding/forge/locale/en"),
          // 用到的 kit / 插件也列上，如 import("@done-coding/forge-kit-agent/locale/en")
        ],
      },
    ],
  },
});
```

2. 挂载前等语言就绪，并在最外层把语言对象交给 `ElConfigProvider`：

```ts
await bridge.locale.ready();
createApp(App).mount("#app");
```

```vue
<ElConfigProvider :locale="bridge.locale.pack.value">
  <AppLayout :bridge="bridge" …>…</AppLayout>
</ElConfigProvider>
```

`#localeSwitcher` 锚不填即获得本组件（经典布局放在顶栏右侧，主题切换旁）。

## 能力边界 / 按需使用

- **显示条件**：`bridge.locale.list.length > 1` 才渲染；只用一种语言的应用不登记即可，零改动。
- **切换过程**：点选后调用 `bridge.locale.set(name)`，加载期间图标显示加载态；加载失败保持原语言，并以 `ElMessage` 提示。
- **`ElConfigProvider` 必须在最外层、且不要用 `app.use(ElementPlus, { locale })` 装语言**：Element Plus 把第一个建立的全局配置当作组件外取词的来源（消息提示、forge 的组件外文案）。套在别的 provider 里、或安装时装了语言，组件外的文案不会跟着切换。开发环境下 AppLayout 挂载后会核对，不一致时在控制台警告。
- **自供 `#localeSwitcher` 锚内容**：须走 `bridge.locale` 直读直写，[MUST NOT] 自造语言状态。
- **收进用户菜单**：终端产品形态的 shell 可以把 `#localeSwitcher` 落位到用户菜单里，组件本身不变。

## bridge 直读直写语义

| 方向 | 访问                      | 语义                                                |
| ---- | ------------------------- | --------------------------------------------------- |
| 读   | `bridge.locale.list`      | 登记的语言（`{ name, label }[]`）                   |
| 读   | `bridge.locale.current`   | 当前语言名                                          |
| 读   | `bridge.locale.loading`   | 是否正在加载                                        |
| 写   | `bridge.locale.set(name)` | 切换：先加载、后生效、记住选择；失败时 Promise 拒绝 |

## API

### Props

无。

### Emits

无。

### Slots

无。

## 关联

- 语言模块：`bridge.locale`（见 bridge 文档）；语言包与取词：`src/locale/README.md`
- 主题切换：`AppTheme`（`#themeSwitcher` 锚默认内容）
