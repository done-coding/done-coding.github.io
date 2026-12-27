# @done-coding/forge-plugin-report

本地事件观察插件，用于检查 forge bridge 事件。

本包独立安装和使用，不进入 `@done-coding/forge` 聚合。

## 安装与使用

```bash
pnpm add @done-coding/forge-plugin-report @done-coding/forge
```

```vue
<script setup lang="ts">
import { EventInspector } from "@done-coding/forge-plugin-report";
import "@done-coding/forge-plugin-report/style.css";
</script>
<template><EventInspector /></template>
```

## 国际化

界面文案内置中文，不配置就是中文。切成英文时，把本包的英文包并进传给 `ElConfigProvider` 的语言对象（命名空间 `dcPluginReport`）：

```ts
import elEn from "element-plus/es/locale/lang/en";
import reportEn from "@done-coding/forge-plugin-report/locale/en";

const locale = { ...elEn, ...reportEn }; // 同时用了 @done-coding/forge 的话，把它的 locale/en 也并进来
```

改词以 `@done-coding/forge-plugin-report/locale/zh-cn` 为底本覆盖对应的键，缺的词回落内置中文。开发期警告与报错保持中文。

## 消费边界

宿主提供 forge 的 `CORE_BRIDGE_KEY`；没有 provider 时空操作且不警告。挂载即订阅，失活或卸载时退订；建议仅在开发或演示环境挂载，无需 bridge 安装步骤。

暂停记录仍订阅且不补录，收起仍记录；缓冲与快照均有界。显示快照不可重放；筛选只改变显示，清空同时清角标和筛选。不提供远程上报、持久化、事件导出或反向定位。

宿主须满足以下 peer 要求：

| 包                   | 范围       |
| -------------------- | ---------- |
| `@done-coding/forge` | 与本包同版 |
| `element-plus`       | `^2.7.0`   |
| `vue`                | `^3.4.0`   |

文档与完整 API：[使用文档](https://done-coding.github.io/forge/)。

仓内 API：[EventInspector](../plugin-report/src/components/event-inspector/docs/README-EventInspector.md)。

MIT，Copyright (c) JustSoSu。完整许可见本包 LICENSE。

