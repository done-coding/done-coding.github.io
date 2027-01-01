# 国际化（locale）

> 安装包：`@done-coding/forge`

forge 各包写给使用者看的文案内置中文，可以切成英文，也可以由应用改词或提供别的语言。语言跟随 Element Plus：应用传给 `ElConfigProvider` 的那个语言对象就是唯一来源，换它，Element Plus 与 forge 一起变。

不引 `vue-i18n`。语言包是普通对象，取词是按路径取值加 `{占位}` 替换。

## 应用怎么接

不做任何配置时是中文。

### 要切换：在 bridge 里登记语言

创建 bridge 时显式列出可选语言，以及每种语言要合并的全部语言包。forge 负责加载、合并成一个对象、记住用户的选择，并在顶栏给出语言切换（`#localeSwitcher` 锚，登记两种以上语言才显示，见 `AppLocale` 文档）。

```ts
const bridge = createCoreBridge({
  // …其余选项
  locale: {
    default: "zh-cn",
    list: [
      {
        name: "zh-cn",
        label: "简体中文",
        // forge 各包中文是内置回落；Element Plus 没有回落，每种语言都要列它的包
        load: () => [import("element-plus/es/locale/lang/zh-cn")],
      },
      {
        name: "en",
        label: "English",
        load: () => [
          import("element-plus/es/locale/lang/en"),
          import("@done-coding/forge/locale/en"),
          // 用到哪个独立包就列哪个；没列的包仍显示中文
          import("@done-coding/forge-kit-agent/locale/en"),
        ],
      },
    ],
  },
});
```

挂载前等记住的语言加载完（首屏不会先闪一下别的语言），并在**最外层**把合并好的对象交给 `ElConfigProvider`：

```ts
await bridge.locale.ready();
app.mount("#app");
```

```vue
<ElConfigProvider :locale="bridge.locale.pack.value">
  <AppLayout :bridge="bridge" …>…</AppLayout>
</ElConfigProvider>
```

- `ElConfigProvider` 要在最外层，且不要用 `app.use(ElementPlus, { locale })` 装语言，否则消息提示等组件外的文案不跟着切换。开发环境下 AppLayout 挂载后会核对并在控制台提示。
- 代码里切换用 `bridge.locale.set(name)`：先加载，加载完成后才生效并记住；加载失败保持原语言，Promise 拒绝。

### 不需要切换：直接交一个语言对象

只用一种语言、或语言由应用自己的设置决定时，也可以不登记，自己把各包的语言包和 Element Plus 的并成一个对象交给 `ElConfigProvider`：

```vue
<template>
  <ElConfigProvider :locale="locale">
    <App />
  </ElConfigProvider>
</template>
<script setup lang="ts">
import elEn from "element-plus/es/locale/lang/en";
import forgeEn from "@done-coding/forge/locale/en";
import agentEn from "@done-coding/forge-kit-agent/locale/en";

const locale = { ...elEn, ...forgeEn, ...agentEn };
</script>
```

各包的语言包与命名空间：

| 包                                 | 英文包                                       | 命名空间                                                |
| ---------------------------------- | -------------------------------------------- | ------------------------------------------------------- |
| `@done-coding/forge`（聚合）       | `@done-coding/forge/locale/en`               | `dcCore`、`dcForm`、`dcData`、`dcNav`、`dcCompose` 合一 |
| `@done-coding/forge-kit-agent`     | `@done-coding/forge-kit-agent/locale/en`     | `dcKitAgent`                                            |
| `@done-coding/forge-kit-flow`      | `@done-coding/forge-kit-flow/locale/en`      | `dcKitFlow`                                             |
| `@done-coding/forge-kit-a2ui`      | `@done-coding/forge-kit-a2ui/locale/en`      | `dcKitA2ui`                                             |
| `@done-coding/forge-plugin-theme`  | `@done-coding/forge-plugin-theme/locale/en`  | `dcPluginTheme`                                         |
| `@done-coding/forge-plugin-tour`   | `@done-coding/forge-plugin-tour/locale/en`   | `dcPluginTour`                                          |
| `@done-coding/forge-plugin-report` | `@done-coding/forge-plugin-report/locale/en` | `dcPluginReport`                                        |

每个包另有 `…/locale/zh-cn`，是内置中文的同一份内容，供改词时当底本。只用单个实现包（如 `@done-coding/forge-form`）时，它自己也有 `locale/en` 与 `locale/zh-cn`。

## 改词

语言包是 `{ name, <命名空间>: 文案树 }`。只想改几个词时，在并出来的对象上覆盖对应命名空间里的键，其余照旧；缺的词回落到内置中文。

```ts
import elZhCn from "element-plus/es/locale/lang/zh-cn";
import forgeZhCn from "@done-coding/forge/locale/zh-cn";

const locale = {
  ...elZhCn,
  ...forgeZhCn,
  dcCore: {
    ...forgeZhCn.dcCore,
    common: { ...forgeZhCn.dcCore.common, confirm: "好的" },
  },
};
```

组件上原来就能传的文案 prop（如 `confirmText`、`endText`）照旧优先：传了用传的，没传才取语言包。

## 加一种语言

照英文包的形状写一份，`name` 写语言名（与 Element Plus 该语言包的 `name` 一致），和 Element Plus 对应的语言包并在一起。类型 `LocaleMessagesOf<…>` 可以保证不缺键；允许只写一部分，缺的词显示中文。

## 应用自己的文案

forge 只翻自己的文案。应用的菜单名、页面里的文字、表单项的 `label` 由应用翻，可以用同一套机制：

- 用 `localeCreateHook("<应用命名空间>", 中文文案)` 造取词 hook（用法见下文「给包开发者：取词」），英文那份 `{ name: "en", <应用命名空间>: … }` 列进登记的 `load`，和各包的语言包并进同一个对象。
- 路由 `meta.title` 可以传返回字符串的函数（如 `title: () => t("menu.home")`）。菜单、面包屑与浏览器页签标题都在读取时调用它，切换语言后跟着变；`routeTitleText(title)` 把字符串或函数形式的标题取成文字，应用自己读 `meta.title` 时用它。菜单短名 `meta.menu.title` 同样可以传函数。
- 接口返回的数据由后端按请求的语言给出（如请求头 `Accept-Language`），forge 不处理。

## 不翻译的内容

- 开发期警告、报错与 `console` 输出，保持中文。
- 给大模型看的提示词与工具描述。

## 行为细节

- 只并入了 Element Plus 的英文包、没并入 forge 的英文包时，forge 的文案仍是中文。
- 组件里取的是最近一层 `ElConfigProvider` 的语言。组件外（事件回调里弹的提示、工具函数、插件安装期）取的是页面上第一个挂载的 `ElConfigProvider` 的语言；嵌套多个不同语言的 `ElConfigProvider` 时，这些位置不认内层的。
- 日期、数字的格式不在这里处理。Element Plus 日期面板的星期、月份名来自 Element Plus 的语言包，一周从哪天开始取自 dayjs 的语言设置；需要中文习惯（周一开始）时，应用自行引入 `dayjs/locale/zh-cn`（可以放在登记的 `load` 里，如 `import("dayjs/locale/zh-cn").then(() => ({}))`，不并进语言对象）。

## 给包开发者：取词

```ts
import { localeCreateHook } from "@done-coding/forge";

const messages = { empty: "暂无数据", total: "共 {total} 条" };
export const useLocaleMine = localeCreateHook("myNamespace", messages);

// 组件 setup 里
const { t, lang } = useLocaleMine();
t("total", { total: 3 }); // 路径有类型约束
```

- `t` 在读取时才解析当前语言，放在模板或 `computed` 里会随语言切换更新；不要在模块加载时取出来存成字符串。
- `lang()` 返回当前语言名；没有配置语言、或语言对象里没有本命名空间时是 `"zh-cn"`。
- 导出的类型：`LocaleMessages`、`LocalePath`、`LocaleMessagesOf`、`LocaleMessagesPartial`、`LocalePack`、`LocaleTranslate`、`LocaleContext`。
