# 整页范例：流程编排页

> 随 `@done-coding/forge-kit-flow` 发布（`node_modules/@done-coding/forge-kit-flow/docs/recipe.md`）。素材面板拖节点、连线、编辑节点、自动保存到浏览器本地、刷新还原。类型检查与浏览器操作都验证过，直接照抄再改节点种类。

```bash
pnpm add @done-coding/forge-kit-flow @antv/x6@3
```

`@antv/x6` 只用来取类型，必须是 3.x，与本包用的是同一份。`main.ts` 里在 forge 样式之后引入 `@done-coding/forge-kit-flow/style.css`。

## `src/pages/flow/nodes.ts`

```ts
import {
  FLOW_PORT_PRESET,
  FlowDecision,
  FlowStartEnd,
  FlowStartEndVariantEnum,
  FlowStep,
  registerFlowCustomNode,
  type FlowMaterialPanelGroupItem,
} from "@done-coding/forge-kit-flow";

/** 内置节点组件读 data 里的这几个字段来显示 */
export interface FlowNodeData {
  title: string;
  description?: string;
  leftColor: string;
  variant?: FlowStartEndVariantEnum;
}

// 必须先注册再使用，否则拖入后画布上看不到节点
registerFlowCustomNode({
  shape: "flow-start-end",
  component: FlowStartEnd,
  width: 140,
  height: 44,
});
registerFlowCustomNode({
  shape: "flow-step",
  component: FlowStep,
  width: 200,
  height: 64,
});
registerFlowCustomNode({
  shape: "flow-decision",
  component: FlowDecision,
  width: 200,
  height: 64,
});

const node = (shape: string, ports: object, data: FlowNodeData) => ({
  shape,
  ports,
  data,
});

export const createStep = (title = "处理步骤") =>
  node("flow-step", FLOW_PORT_PRESET.process(), {
    title,
    description: "说明要做什么",
    leftColor: "var(--dc-core-primary-color)",
  });

export const materialGroups: FlowMaterialPanelGroupItem[] = [
  {
    name: "event",
    title: "起止",
    collapsable: true,
    children: [
      node("flow-start-end", FLOW_PORT_PRESET.entry(), {
        title: "开始",
        leftColor: "var(--dc-core-success-color)",
        variant: FlowStartEndVariantEnum.START,
      }),
      node("flow-start-end", FLOW_PORT_PRESET.exit(), {
        title: "结束",
        leftColor: "var(--dc-core-info-color)",
        variant: FlowStartEndVariantEnum.END,
      }),
    ],
  },
  {
    name: "action",
    title: "处理",
    collapsable: true,
    children: [
      createStep(),
      node("flow-decision", FLOW_PORT_PRESET.branch(2), {
        title: "条件判断",
        description: "两个出口",
        leftColor: "var(--dc-core-warning-color)",
      }),
    ],
  },
];
```

## `src/pages/flow/config.ts`

```ts
import type { AppPageProps } from "@done-coding/forge";
import type { FlowProps } from "@done-coding/forge-kit-flow";
import { materialGroups } from "./nodes";

/** 手动拉线与「+」快捷添加共用 */
export const FLOW_EDGE = {
  attrs: { line: { stroke: "var(--dc-core-info-color)", strokeWidth: 2 } },
  connector: { name: "smooth" },
};

export const useFlowPageConfig = () => ({
  props: { fullViewport: true, fullMode: "height" } satisfies AppPageProps,
  flowProps: {
    height: "var(--app-viewport-max-height)", // 不要写 100%：AppPage 内层没有确定高度
    width: "100%",
    materialPanelLayout: { width: "248px" },
    nodeDetailPanelLayout: { width: "300px" },
    materialPanelProps: {
      title: "节点素材",
      groupList: materialGroups,
      // 单列：columnWidth = 面板宽 - 20
      layoutOptions: {
        columns: 1,
        columnWidth: 228,
        rowHeight: 80,
        dx: 0,
        dy: 8,
      },
    },
    editorProps: {
      connecting: {
        allowMulti: "withPort",
        createEdge() {
          return this.createEdge(FLOW_EDGE);
        },
        // 桩分组：top 只进，bottom 只出
        validateConnection: ({ sourceCell, targetCell, targetPort }) =>
          !!targetCell?.isNode() &&
          sourceCell !== targetCell &&
          targetCell.getPort(targetPort ?? "")?.group === "top",
      },
    },
  } satisfies FlowProps,
});
```

## `src/pages/flow/Index.vue`

```vue
<template>
  <AppPage v-bind="config.props">
    <FlowBox
      v-bind="config.flowProps"
      @graph-created="onGraphCreated"
      @add-node-request="addNext"
    >
      <template #nodeDetailPanel="{ node }">
        <NodePanel v-if="node" :key="node.id" :node="node" />
      </template>
    </FlowBox>
  </AppPage>
</template>
<script setup lang="ts">
import { onBeforeUnmount } from "vue";
import type { Graph, Node } from "@antv/x6";
import { AppPage } from "@done-coding/forge";
import { FlowBox } from "@done-coding/forge-kit-flow";
import NodePanel from "./NodePanel.vue";
import { FLOW_EDGE, useFlowPageConfig } from "./config";
import { createStep } from "./nodes";

const KEY = "my-app:flow";
const config = useFlowPageConfig();
let graph: Graph | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

const save = () => {
  clearTimeout(timer);
  if (!graph) return;
  const { cells } = graph.toJSON();
  // tools 是悬停时的「+」，不属于流程内容
  localStorage.setItem(
    KEY,
    JSON.stringify({ cells: cells.map(({ tools: _tools, ...cell }) => cell) }),
  );
};

const onGraphCreated = (instance: Graph) => {
  graph = instance;
  const raw = localStorage.getItem(KEY);
  if (raw) instance.fromJSON(JSON.parse(raw)); // 此时还没挂撤销，恢复不进撤销栈
  const later = () => {
    clearTimeout(timer);
    timer = setTimeout(save, 300);
  };
  instance.on("cell:added", later);
  instance.on("cell:removed", later);
  instance.on("cell:change:*", ({ key, options }) => {
    if (key !== "tools" && !options?.flowHighlight) later();
  });
};
onBeforeUnmount(save);

/** 点节点下方的「+」：在下面接一个步骤 */
const addNext = (source: Node) => {
  if (!graph) return;
  const port = source.getPorts().find((p) => p.group === "bottom");
  const { x, y } = source.getPosition();
  const next = graph.addNode({ ...createStep(), x, y: y + 140 });
  graph.addEdge({
    ...FLOW_EDGE,
    source: { cell: source.id, port: port?.id },
    target: { cell: next.id, port: next.getPorts()[0]?.id },
  });
};
</script>
```

## `src/pages/flow/NodePanel.vue`

```vue
<template>
  <!-- 拦下单输入框回车触发的原生提交 -->
  <div class="node-panel" @submit.prevent>
    <FormMain :list="list" :data="form" label-position="top" />
  </div>
</template>
<script setup lang="ts">
import { reactive, watch } from "vue";
import type { Node } from "@antv/x6";
import { ElInput } from "element-plus";
import { FormMain, swiftFormItemConfig } from "@done-coding/forge";
import type { FormItemConfigList } from "@done-coding/forge";
import type { FlowNodeData } from "./nodes";

const { node } = defineProps<{ node: Node }>();
type NodeForm = Required<Pick<FlowNodeData, "title" | "description">>;

const { title, description = "" } = node.getData<FlowNodeData>();
const form = reactive<NodeForm>({ title, description });
const list: FormItemConfigList<NodeForm, {}> = [
  swiftFormItemConfig({
    key: "title",
    label: "名称",
    render: ElInput,
    required: true,
  }),
  swiftFormItemConfig({ key: "description", label: "说明", render: ElInput }),
];
watch(form, (value) => node.setData({ ...value })); // setData 默认合并
</script>
<style scoped>
.node-panel {
  padding: 16px;
}
</style>
```

## 常用改法

| 要什么     | 怎么改                                                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ |
| 节点出入口 | `FLOW_PORT_PRESET`：`entry()` 只出、`exit()` 只进、`process()` 上进下出、`branch(n)` 一进 n 出、`gateway()` 四向         |
| 自己画节点 | 写一个 Vue 组件交给 `registerFlowCustomNode` 的 `component`                                                              |
| 自定工具栏 | `<template #actionBar="{ graph, toggleMaterialPanel, canDelNode, isReady }">`；`graph.undo()` / `redo()` / `zoomToFit()` |
| 空画布提示 | `#emptyGuide` 插槽                                                                                                       |
| 不要小地图 | `flowProps` 加 `showMiniMap: false`                                                                                      |
| 存到后端   | 把 `localStorage` 两处换成接口，数据仍是 `{ cells }`                                                                     |
