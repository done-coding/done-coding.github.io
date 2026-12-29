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
} from "@/api/flow-runs";
import { useFlowRunsLocale } from "./locale";

type FlowRunsTagType = "info" | "primary" | "success" | "danger" | "warning";

const FLOW_RUNS_STATUS_TAG: Record<FlowRunStatus, FlowRunsTagType> = {
  queued: "info",
  running: "primary",
  succeeded: "success",
  failed: "danger",
};

const FLOW_RUNS_STEP_STATUS_TAG: Record<
  FlowRunStep["status"],
  FlowRunsTagType
> = {
  done: "success",
  running: "primary",
  failed: "danger",
  skipped: "warning",
  pending: "info",
};

type FlowRunsT = ReturnType<typeof useFlowRunsLocale>["t"];

/** 耗时文案：没量到（没跑完）显示「—」，不写成 0 */
const flowRunsDurationText = (ms?: number) => {
  if (ms === undefined) return "—";
  if (ms < 1000) return \`\${ms} ms\`;
  return \`\${(ms / 1000).toFixed(1)} s\`;
};

const flowRunsStatusTag = (t: FlowRunsT, status: FlowRunStatus) => (
  <ElTag type={FLOW_RUNS_STATUS_TAG[status]} disableTransitions>
    {t(\`status.\${status}\`)}
  </ElTag>
);

const buildFlowRunsColumns = (
  t: FlowRunsT,
  narrow: boolean,
): ElTableColumnProps<FlowRun>[] => {
  const flowName: ElTableColumnProps<FlowRun> = {
    prop: "flowName",
    label: t("columns.flow"),
    minWidth: 110,
    render: ({ row }) => (
      <span>
        {row.flowName} · #{row.id}
      </span>
    ),
  };
  const status: ElTableColumnProps<FlowRun> = {
    prop: "status",
    label: t("columns.status"),
    width: 84,
    render: ({ row }) => flowRunsStatusTag(t, row.status),
  };
  const duration: ElTableColumnProps<FlowRun> = {
    prop: "durationMs",
    label: t("columns.duration"),
    width: 84,
    render: ({ row }) => <span>{flowRunsDurationText(row.durationMs)}</span>,
  };
  // 分栏档列表只有窄窄一列：流程、状态、耗时
  if (narrow) return [flowName, status, duration];
  return [
    flowName,
    {
      prop: "trigger",
      label: t("columns.trigger"),
      width: 90,
      render: ({ row }) => <span>{t(\`trigger.\${row.trigger}\`)}</span>,
    },
    status,
    { prop: "startedAt", label: t("columns.startedAt"), minWidth: 170 },
    duration,
    { prop: "stepCount", label: t("columns.stepCount"), width: 80 },
  ];
};

export type FlowRunsDetailTabKey = "steps" | "io" | "timing";

/**
 * 运行记录：列表按流程、状态、开始日期筛选，运行中的靠自动刷新推进；
 * 详情三页签——步骤树（\`FlowRunBox\`）、整次运行的入参出参（\`FlowRunIo\`）、每步耗时（\`ListLayout\`）。
 * 运行与数据都来自模拟后端。
 */
export const useFlowRunsConfig = () => {
  const { t } = useFlowRunsLocale();
  // 搜索项、列与档位无关的部分放在函数外：切档时只换列，搜索条件不重置
  const searchList: FormItemConfigList = [
    swiftFormItemConfig({
      key: "flowId",
      label: t("search.flow"),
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
      label: t("search.status"),
      render: FormSelect,
      props: {
        clearable: true,
        options: (Object.keys(FLOW_RUNS_STATUS_TAG) as FlowRunStatus[]).map(
          (value) => ({ label: t(\`status.\${value}\`), value }),
        ),
      },
    }),
    {
      key: "dateRange",
      label: t("search.startDate"),
      render: ElDatePicker,
      props: {
        type: "daterange",
        valueFormat: "YYYY-MM-DD",
        startPlaceholder: t("search.start"),
        endPlaceholder: t("search.end"),
        clearable: true,
      },
    },
  ];
  const columns = {
    split: buildFlowRunsColumns(t, true),
    sheet: buildFlowRunsColumns(t, false),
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
        ) =>
          record
            ? t("detailTitle", { flow: record.flowName, id: record.id })
            : "",
        viewLayoutProps: detailView.value,
      }) satisfies Partial<AppPageListDetailProps<FlowRunDetail>>,
  );

  /** 「耗时」页签：每步一行，占比用进度条；并行支的子步缩进一级 */
  const timingColumns: ElTableColumnProps<FlowRunTimingRow>[] = [
    {
      prop: "label",
      label: t("timing.step"),
      minWidth: 140,
      render: ({ row }) => (
        <span>{row.depth ? \`└ \${row.label}\` : row.label}</span>
      ),
    },
    {
      prop: "status",
      label: t("timing.status"),
      width: 84,
      render: ({ row }) => (
        <ElTag type={FLOW_RUNS_STEP_STATUS_TAG[row.status]} disableTransitions>
          {t(\`stepStatus.\${row.status}\`)}
        </ElTag>
      ),
    },
    {
      prop: "durationMs",
      label: t("timing.duration"),
      width: 90,
      render: ({ row }) => <span>{flowRunsDurationText(row.durationMs)}</span>,
    },
    {
      prop: "share",
      label: t("timing.share"),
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

  const detailTabs: (TabsMainItem & { key: FlowRunsDetailTabKey })[] = [
    { key: "steps", title: t("tabs.steps") },
    { key: "io", title: t("tabs.io") },
    { key: "timing", title: t("tabs.timing") },
  ];
  const activeTab = ref<FlowRunsDetailTabKey>("steps");

  return {
    props,
    detailTabs,
    activeTab,
    timingProps,
    meta: "流程运行记录（自动刷新）与详情三页签：步骤树、入参出参、耗时",
  };
};
`;export{n as f};
