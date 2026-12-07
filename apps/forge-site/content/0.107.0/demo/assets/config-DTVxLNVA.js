const n=`import { computed, ref } from "vue";
import { ElDatePicker, ElProgress, ElTag } from "element-plus";
import {
  FormSelect,
  type AppPageListDetailListLayoutProps,
  type AppPageListDetailProps,
  type ElTableColumnProps,
  type FormItemConfigList,
  type ListLayoutProps,
  type TabsMainItem,
  swiftFormItemConfig,
} from "@done-coding/forge";
import {
  flowRunDetail,
  flowRunFlowAll,
  flowRunList,
  flowRunTiming,
  type FlowRun,
  type FlowRunDetail,
  type FlowRunStatus,
  type FlowRunStep,
  type FlowRunTimingRow,
  type FlowRunTrigger,
} from "@/api/flow-runs";

type FlowRunsTagType = "info" | "primary" | "success" | "danger" | "warning";

const FLOW_RUNS_STATUS_META: Record<
  FlowRunStatus,
  { label: string; type: FlowRunsTagType }
> = {
  queued: { label: "排队", type: "info" },
  running: { label: "运行中", type: "primary" },
  succeeded: { label: "成功", type: "success" },
  failed: { label: "失败", type: "danger" },
};

const FLOW_RUNS_STEP_STATUS_META: Record<
  FlowRunStep["status"],
  { label: string; type: FlowRunsTagType }
> = {
  done: { label: "完成", type: "success" },
  running: { label: "运行中", type: "primary" },
  failed: { label: "失败", type: "danger" },
  skipped: { label: "跳过", type: "warning" },
  pending: { label: "未执行", type: "info" },
};

const FLOW_RUNS_TRIGGER_LABEL: Record<FlowRunTrigger, string> = {
  manual: "手动",
  schedule: "定时",
  api: "接口",
  debug: "调试",
};

/** 耗时文案：没量到（没跑完）显示「—」，不写成 0 */
const flowRunsDurationText = (ms?: number) => {
  if (ms === undefined) return "—";
  if (ms < 1000) return \`\${ms} ms\`;
  return \`\${(ms / 1000).toFixed(1)} s\`;
};

const flowRunsStatusTag = (status: FlowRunStatus) => (
  <ElTag type={FLOW_RUNS_STATUS_META[status].type} disableTransitions>
    {FLOW_RUNS_STATUS_META[status].label}
  </ElTag>
);

const buildFlowRunsColumns = (
  narrow: boolean,
): ElTableColumnProps<FlowRun>[] => {
  const flowName: ElTableColumnProps<FlowRun> = {
    prop: "flowName",
    label: "流程",
    minWidth: 110,
    render: ({ row }) => (
      <span>
        {row.flowName} · #{row.id}
      </span>
    ),
  };
  const status: ElTableColumnProps<FlowRun> = {
    prop: "status",
    label: "状态",
    width: 84,
    render: ({ row }) => flowRunsStatusTag(row.status),
  };
  const duration: ElTableColumnProps<FlowRun> = {
    prop: "durationMs",
    label: "耗时",
    width: 84,
    render: ({ row }) => <span>{flowRunsDurationText(row.durationMs)}</span>,
  };
  // 分栏档列表只有窄窄一列：流程、状态、耗时
  if (narrow) return [flowName, status, duration];
  return [
    flowName,
    {
      prop: "trigger",
      label: "触发方式",
      width: 90,
      render: ({ row }) => <span>{FLOW_RUNS_TRIGGER_LABEL[row.trigger]}</span>,
    },
    status,
    { prop: "startedAt", label: "开始时间", minWidth: 170 },
    duration,
    { prop: "stepCount", label: "步骤数", width: 80 },
  ];
};

export type FlowRunsDetailTabKey = "steps" | "io" | "timing";

const FLOW_RUNS_DETAIL_TABS: (TabsMainItem & { key: FlowRunsDetailTabKey })[] =
  [
    { key: "steps", title: "步骤树" },
    { key: "io", title: "入参出参" },
    { key: "timing", title: "耗时" },
  ];

/**
 * 运行记录：列表按流程、状态、开始日期筛选，运行中的靠自动刷新推进；
 * 详情三页签——步骤树（\`FlowRunBox\`）、整次运行的入参出参（\`FlowRunIo\`）、每步耗时（\`ListLayout\`）。
 * 运行与数据都来自模拟后端。
 */
export const useFlowRunsConfig = () => {
  // 搜索项、列与档位无关的部分放在函数外：切档时只换列，搜索条件不重置
  const searchList: FormItemConfigList = [
    swiftFormItemConfig({
      key: "flowId",
      label: "流程",
      render: FormSelect,
      props: {
        clearable: true,
        getOptions: () =>
          flowRunFlowAll().then((flows) =>
            flows.map((flow) => ({ label: flow.name, value: flow.id })),
          ),
      },
    }),
    swiftFormItemConfig({
      key: "status",
      label: "状态",
      render: FormSelect,
      props: {
        clearable: true,
        options: Object.entries(FLOW_RUNS_STATUS_META).map(([value, meta]) => ({
          label: meta.label,
          value,
        })),
      },
    }),
    {
      key: "dateRange",
      label: "开始日期",
      render: ElDatePicker,
      props: {
        type: "daterange",
        valueFormat: "YYYY-MM-DD",
        startPlaceholder: "开始",
        endPlaceholder: "结束",
        clearable: true,
      },
    },
  ];
  const columns = {
    split: buildFlowRunsColumns(true),
    sheet: buildFlowRunsColumns(false),
  };

  const listLayoutProps = (
    mode: "split" | "sheet",
  ): AppPageListDetailListLayoutProps<FlowRun> => ({
    api: flowRunList,
    rowKey: "id",
    list: searchList,
    columns: columns[mode],
    // 排队、运行中的记录靠轮询推进：默认开自动刷新，工具栏开关仍可手动关
    isAutoRefresh: true,
    refreshInterval: 3,
  });

  // 详情：这一条还没跑完就开详情的自动刷新，跑完自动关（开关仍在详情工具条上）
  const detailAutoRefresh = ref(false);
  const detailApi = (params?: { id: string | number }) =>
    flowRunDetail(params).then((detail) => {
      detailAutoRefresh.value =
        detail.status === "queued" || detail.status === "running";
      return detail;
    });
  // ViewLayout 的自动刷新是 v-model（defineModel），不在 ViewLayoutProps 类型里，经变量传进 viewLayoutProps
  const detailView = computed(() => {
    const view = {
      showAutoRefresh: true,
      isAutoRefresh: detailAutoRefresh.value,
      "onUpdate:isAutoRefresh": (value: boolean) => {
        detailAutoRefresh.value = value;
      },
    };
    return view;
  });

  const props = computed(
    () =>
      ({
        listLayoutProps,
        // 选中的运行镜像到 ?id=，从流程调试「看这次运行的结果」点进来时直接选中那一次
        queryKey: "id",
        detailApi,
        detailTitle: (
          _data: FlowRunDetail | undefined,
          record: FlowRun | undefined,
        ) => (record ? \`\${record.flowName} · 运行 #\${record.id}\` : ""),
        viewLayoutProps: detailView.value,
      }) satisfies Partial<AppPageListDetailProps<FlowRunDetail>>,
  );

  /** 「耗时」页签：每步一行，占比用进度条；并行支的子步缩进一级 */
  const timingColumns: ElTableColumnProps<FlowRunTimingRow>[] = [
    {
      prop: "label",
      label: "步骤",
      minWidth: 140,
      render: ({ row }) => (
        <span>{row.depth ? \`└ \${row.label}\` : row.label}</span>
      ),
    },
    {
      prop: "status",
      label: "状态",
      width: 84,
      render: ({ row }) => (
        <ElTag
          type={FLOW_RUNS_STEP_STATUS_META[row.status].type}
          disableTransitions
        >
          {FLOW_RUNS_STEP_STATUS_META[row.status].label}
        </ElTag>
      ),
    },
    {
      prop: "durationMs",
      label: "耗时",
      width: 90,
      render: ({ row }) => <span>{flowRunsDurationText(row.durationMs)}</span>,
    },
    {
      prop: "share",
      label: "占整次运行",
      minWidth: 180,
      render: ({ row }) =>
        row.share === undefined ? (
          <span>—</span>
        ) : (
          <ElProgress
            percentage={Math.round(row.share * 100)}
            strokeWidth={10}
          />
        ),
    },
  ];
  const timingProps = {
    api: flowRunTiming,
    rowKey: "key",
    columns: timingColumns,
    // 一次返回全部步骤：不要分页器
    tableMainProps: { showPager: false },
  } satisfies Partial<ListLayoutProps<FlowRunTimingRow, any, any, any, any>>;

  const activeTab = ref<FlowRunsDetailTabKey>("steps");

  return {
    props,
    detailTabs: FLOW_RUNS_DETAIL_TABS,
    activeTab,
    timingProps,
    meta: "流程运行记录（自动刷新）与详情三页签：步骤树、入参出参、耗时",
  };
};
`;export{n as f};
