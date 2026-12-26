# @done-coding/forge-kit-flow

Vue 3 流程编排与只读运行轨迹组件库。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合。

## 安装与使用

```bash
pnpm add @done-coding/forge-kit-flow
```

```ts
import { FlowBox } from "@done-coding/forge-kit-flow";
import "@done-coding/forge-kit-flow/style.css";
```

完整的一页（素材、连线、编辑、自动保存）见 [整页范例](./kit-flow-recipe.md)，直接照抄再改。

在 forge 应用里把 `FlowBox` 放进 `AppPage`；画布要占满时给 `AppPage` 开 `fullViewport`。

## 国际化

界面文案内置中文，不配置就是中文。切成英文时，把本包的英文包并进传给 `ElConfigProvider` 的语言对象（命名空间 `dcKitFlow`）：

```ts
import elEn from "element-plus/es/locale/lang/en";
import flowEn from "@done-coding/forge-kit-flow/locale/en";

const locale = { ...elEn, ...flowEn }; // 同时用了 @done-coding/forge 的话，把它的 locale/en 也并进来
```

改词以 `@done-coding/forge-kit-flow/locale/zh-cn` 为底本覆盖对应的键，缺的词回落内置中文。开发期警告与报错保持中文。

素材面板的标题、搜索占位与无结果文案在面板挂载时取定，切语言后需重新挂载面板。

## 消费边界

注入键按本包包名取值（0.105 起），须与 `@done-coding/forge` 同版安装。

支持默认 pnpm 依赖提升配置，不支持 `hoist=false`。消费者无需直接补充 tslib 或 packageExtensions。适配器与画布须解析到同一 X6 实例；本包声明 tslib `^2.8.1`（0BSD）、@antv/x6-vue-shape `^3.0.2`（MIT，peer 为 X6 3）。

宿主须满足以下 peer 要求：

| 包                        | 范围       |
| ------------------------- | ---------- |
| `@element-plus/icons-vue` | `^2.3.1`   |
| `element-plus`            | `^2.7.0`   |
| `lodash`                  | `^4.17.21` |
| `vue`                     | `^3.4.0`   |

文档与完整 API：[使用文档](https://done-coding.github.io/forge/)。

MIT，Copyright (c) JustSoSu。完整许可见本包 LICENSE。

