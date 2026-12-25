# Report：本地事件观察

`@done-coding/forge-plugin-report` 提供事件查看器 `EventInspector`，用来在开发或演示环境里观察 forge bridge 上流过的事件。它只做本地观察，不做远程上报、持久化或事件导出。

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

组件挂载即订阅，失活或卸载时退订，不需要 bridge 安装步骤；宿主没有提供 bridge 时不做任何事，也不告警。记录与显示快照都有上限，筛选只改变显示。

行为与边界见 [EventInspector 使用文档](./src/components/event-inspector/README.md)。
