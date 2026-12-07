import{d as T,v as G,o as d,a as h,x as r,D as p,F as I,A as D,k as B,e as S,C,M as V,b as P,u as x,m as W,n as U,h as $}from"./vue-D8dXwhdX.js";import{_ as A}from"./_plugin-vue_export-helper-BffYpcM-.js";import{f as K}from"./config-DTVxLNVA.js";import{d as E}from"./line-SELG1YgQ.js";import{V as M}from"./ViewLayout.vue-szbU36aa.js";import{A as j}from"./AppPage.vue-_bZ1cJwo.js";import"./service-visitor-CAJ3Gwqv.js";import"./lodash-CubKM1V4.js";import"./HeightProvider.vue-DCIaKJm-.js";import"./index-CJc5JpqI.js";import"./service-visitor-D2s00fwO.js";import"./http-response-BmHi5hIG.js";import"./AutoRefreshGroup.vue-wAjWjNJN.js";import"./ActionBtn.vue-B3ZN0bU3.js";import"./slot-region-9DnMhBW_.js";import"./use-context-defaults-gliD_7em.js";import"./ActionBtnGroup.vue-m_HfWs4c.js";const z={class:"cost-scenario"},H={class:"cost-scenario__summary"},q={class:"cost-scenario__facts"},Q={class:"cost-scenario__count"},J={class:"cost-scenario__gains"},X={class:"cost-scenario__backend"},Y={class:"cost-scenario__no"},Z={class:"cost-scenario__mark"},nn=T({__name:"CostScenario",props:{scenario:{}},setup(n){return(s,e)=>{const l=G("RouterLink");return d(),h("div",z,[r("p",H,p(n.scenario.summary),1),r("div",q,[r("div",Q,[r("strong",null,"+"+p(n.scenario.added),1),r("span",null,"行，删 "+p(n.scenario.removed)+" 行",1),r("small",null,"改 "+p(n.scenario.diffs.length)+" 个文件，都是配置",1)]),r("div",J,[e[0]||(e[0]=r("p",null,"同时自动得到",-1)),r("ul",null,[(d(!0),h(I,null,D(n.scenario.gains,t=>(d(),h("li",{key:t},p(t),1))),128))]),r("p",X,"后端："+p(n.scenario.backend),1)])]),(d(!0),h(I,null,D(n.scenario.diffs,t=>(d(),h("figure",{key:t.file,class:"cost-scenario__diff"},[r("figcaption",null,[r("code",null,p(t.file),1),B(l,{to:n.scenario.path},{default:S(()=>[...e[1]||(e[1]=[C("看这一页 →",-1)])]),_:1},8,["to"])]),r("pre",null,[(d(!0),h(I,null,D(t.lines,(a,m)=>(d(),h("span",{key:m,class:V(["cost-scenario__line",`is-${a.kind}`])},[r("span",Y,p(a.no??""),1),r("span",Z,p(a.kind==="add"?"+":a.kind==="del"?"-":" "),1),C(p(a.text||" ")+`
`,1)],2))),128))])]))),128))])}}}),en=A(nn,[["__scopeId","data-v-7cc9288a"]]),tn=`import { computed, ref, shallowRef } from "vue";
import { ElInput, ElInputNumber, ElSwitch, ElTag } from "element-plus";
import {
  FormSelect,
  type AppPageProps,
  type ElTableColumnProps,
  type FormItemConfigList,
  type ListLayoutProps,
  type ViewLayoutButtonConfig,
  type ViewLayoutProps,
  swiftFormItemConfig,
} from "@done-coding/forge";
import type { FlowRunStepsProps } from "@done-coding/forge-kit-flow";
import {
  flowRunDebugLogs,
  flowRunDebugResume,
  flowRunDebugStart,
  flowRunDebugState,
  flowRunDebugStep,
  flowRunFlowAll,
  type FlowRunDebugInput,
  type FlowRunDebugLog,
  type FlowRunDebugState,
  type FlowRunDebugStatus,
} from "@/api/flow-runs";

const FLOW_DEBUG_STATUS_LABEL: Record<FlowRunDebugStatus, string> = {
  paused: "已暂停，等待单步或继续",
  running: "运行中",
  succeeded: "成功",
  failed: "失败",
};

const FLOW_DEBUG_LOG_TAG: Record<
  FlowRunDebugLog["level"],
  { label: string; type: "info" | "success" | "danger" }
> = {
  info: { label: "信息", type: "info" },
  success: { label: "完成", type: "success" },
  error: { label: "错误", type: "danger" },
};

/**
 * 流程调试：左栏选流程、填入参，「开始调试」后停在第一步之前；
 * 中间 \`ViewLayout\` 拉调试运行的状态交给 \`FlowRunBox\`，工具条「单步」执行一步、「继续」转自动执行（自动刷新跟进）；
 * 右栏窄列表是这次调试的日志，按状态里的日志条数取，与步骤树同一时刻。运行为模拟。
 */
export interface FlowDebugPageHandlers {
  /** 进来时选中的流程（\`?flow=\` 的原值，从流程编排「试运行」带过来）；没有或不合法时选第一条 */
  flowId: () => unknown;
  /** 跑完后去运行记录看这一次 */
  openRun: (runId: number) => void;
}

/** \`?flow=\` 的值转成流程 id：不是正整数时选第一条 */
const flowDebugInitialFlow = (raw: unknown) => {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : 1;
};

export const useFlowDebugConfig = (handlers: FlowDebugPageHandlers) => {
  /** 当前调试运行 */
  const runId = ref<number>();
  /** 最近一次拿到的状态：工具条按钮、标题、日志条数都看它 */
  const state = shallowRef<FlowRunDebugState>();
  /** 步骤树选中的步：跑到新的一步时跟过去 */
  const activeKey = ref<string>();
  /** 中间执行视图的自动刷新：「继续」后打开，停下或结束时关上 */
  const autoRefresh = ref(false);

  const flowDebugAccept = (next: FlowRunDebugState) => {
    if (next.focusKey && next.focusKey !== state.value?.focusKey)
      activeKey.value = next.focusKey;
    if (next.status !== "running") autoRefresh.value = false;
    state.value = next;
    return next;
  };

  const props = {
    // 步骤树与进出料要横向空间：铺满
    contentCentered: false,
    leftWidth: "300px",
    rightWidth: "300px",
  } satisfies AppPageProps;

  // ── 左栏：入参表单 ─────────────────────────────────────────────────

  const formList: FormItemConfigList = [
    swiftFormItemConfig({
      key: "flowId",
      label: "流程",
      init: flowDebugInitialFlow(handlers.flowId()),
      render: FormSelect,
      props: {
        placeholder: "选择流程",
        getOptions: () =>
          flowRunFlowAll().then((flows) =>
            flows.map((flow) => ({ label: flow.name, value: flow.id })),
          ),
      },
      rules: [{ required: true, message: "请选择流程" }],
    }),
    swiftFormItemConfig({
      key: "topic",
      label: "主题",
      init: "春季新品发布会",
      render: ElInput,
      props: { clearable: true, maxlength: 40, placeholder: "这次生成写什么" },
      required: true,
    }),
    swiftFormItemConfig({
      key: "tone",
      label: "语气",
      init: "轻松",
      render: FormSelect,
      props: {
        options: ["轻松", "正式", "幽默"].map((tone) => ({
          label: tone,
          value: tone,
        })),
      },
    }),
    {
      key: "length",
      label: "目标字数",
      init: 800,
      render: ElInputNumber,
      props: { min: 200, max: 3000, step: 100 },
    },
    {
      key: "simulateFailure",
      label: "模拟失败",
      init: () => false,
      tip: "打开后倒数第二步返回失败，看失败步骤怎么展示",
      render: (vModelSugar) => <ElSwitch {...vModelSugar} />,
    },
  ];

  const launchView = {
    title: "调试入参",
    // 只作容器：标题位，不拉数
    showNavigation: false,
  } satisfies ViewLayoutProps;

  const launchForm = {
    list: formList,
    labelPosition: "top" as const,
    submitText: "开始调试",
    // 表单序列化结果即调试入参
    submitFn: (data: object) =>
      flowRunDebugStart(data as FlowRunDebugInput).then((next) => {
        flowDebugAccept(next);
        // 换 runId：执行视图重拉、日志列表换查询条件
        runId.value = next.runId;
      }),
  };

  // ── 中间：执行视图 ─────────────────────────────────────────────────

  const toolbarButtons: ViewLayoutButtonConfig[] = [
    {
      key: "step",
      label: "单步",
      show: () => state.value?.status === "paused",
      actionBtnProps: (ctx) => ({
        type: "primary",
        // 请求在这一步跑完时返回：按钮自带 loading
        onClick: () =>
          flowRunDebugStep(state.value!.runId).then(() => ctx.refresh()),
      }),
    },
    {
      key: "resume",
      label: "继续",
      show: () => state.value?.status === "paused",
      actionBtnProps: (ctx) => ({
        onClick: () =>
          flowRunDebugResume(state.value!.runId).then(() => {
            autoRefresh.value = true;
            return ctx.refresh();
          }),
      }),
    },
    {
      key: "open-run",
      label: "看这次运行的结果",
      show: () =>
        state.value?.status === "succeeded" || state.value?.status === "failed",
      actionBtnProps: () => ({
        type: "primary",
        onClick: () => handlers.openRun(state.value!.runId),
      }),
    },
  ];

  const runView = computed((): ViewLayoutProps<{ runId?: number }> => {
    const current = state.value;
    return {
      // 还没开始调试：只作容器，不拉数、不出刷新按钮
      api:
        runId.value === undefined
          ? undefined
          : () => flowRunDebugState(runId.value!).then(flowDebugAccept),
      params: { runId: runId.value },
      // 开始新的调试即换令牌重拉
      refreshToken: runId.value,
      title: current
        ? \`\${current.flowName} · 调试 #\${current.runId} · \${
            FLOW_DEBUG_STATUS_LABEL[current.status]
          }（\${current.doneCount}/\${current.total}）\`
        : "执行视图",
      leftExtraButtons: toolbarButtons,
      showNavigation: false,
    };
  });

  const stepsProps = (data?: FlowRunDebugState): FlowRunStepsProps => ({
    steps: data?.steps ?? [],
    emptyText: "选好流程、填好入参后点「开始调试」",
  });

  // ── 右栏：单步日志 ─────────────────────────────────────────────────

  const logColumns: ElTableColumnProps<FlowRunDebugLog>[] = [
    { prop: "at", label: "时间", width: 82 },
    {
      prop: "text",
      label: "日志",
      minWidth: 160,
      render: ({ row }) => (
        <span>
          <ElTag
            type={FLOW_DEBUG_LOG_TAG[row.level].type}
            size="small"
            disableTransitions
          >
            {FLOW_DEBUG_LOG_TAG[row.level].label}
          </ElTag>{" "}
          {row.text}
        </span>
      ),
    },
  ];

  const logList = computed(
    () =>
      ({
        api: flowRunDebugLogs,
        rowKey: "id",
        title: "单步日志",
        columns: logColumns,
        // 与执行视图同一时刻：按那次状态里的日志条数取；条数一变列表即重查
        staticQuery: { runId: runId.value, until: state.value?.logCount },
        tableMainProps: { showPager: false, showToolbar: false },
      }) satisfies Partial<
        ListLayoutProps<FlowRunDebugLog, any, any, any, any>
      >,
  );

  return {
    props,
    launchView,
    launchForm,
    runView,
    stepsProps,
    logList,
    runId,
    activeKey,
    autoRefresh,
    meta: "流程调试：选流程填入参，单步 / 继续推进模拟运行，右栏看日志",
  };
};
`;function on(n,s,e,l,t,a,m){let i;m?typeof m=="function"?i={callback:m}:i=m:i={},typeof i.context>"u"&&(i.context=4);const g=i.context;if(i.newlineIsToken)throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");if(i.callback){const{callback:w}=i;E(e,l,Object.assign(Object.assign({},i),{callback:v=>{const k=_(v);w(k)}}))}else return _(E(e,l,i));function _(w){if(!w)return;w.push({value:"",lines:[]});function v(u){return u.map(function(o){return" "+o})}const k=[];let y=0,R=0,b=[],F=1,L=1;for(let u=0;u<w.length;u++){const o=w[u],c=o.lines||sn(o.value);if(o.lines=c,o.added||o.removed){if(!y){const f=w[u-1];y=F,R=L,f&&(b=g>0?v(f.lines.slice(-g)):[],y-=b.length,R-=b.length)}for(const f of c)b.push((o.added?"+":"-")+f);o.added?L+=c.length:F+=c.length}else{if(y)if(c.length<=g*2&&u<w.length-2)for(const f of v(c))b.push(f);else{const f=Math.min(c.length,g);for(const N of v(c.slice(0,f)))b.push(N);const O={oldStart:y,oldLines:F-y+f,newStart:R,newLines:L-R+f,lines:b};k.push(O),y=0,R=0,b=[]}F+=c.length,L+=c.length}}for(const u of k)for(let o=0;o<u.lines.length;o++)u.lines[o].endsWith(`
`)?u.lines[o]=u.lines[o].slice(0,-1):(u.lines.splice(o+1,0,"\\ No newline at end of file"),o++);return{oldFileName:n,newFileName:s,oldHeader:t,newHeader:a,hunks:k}}}function sn(n){const s=n.endsWith(`
`),e=n.split(`
`).map(l=>l+`
`);return s?e.pop():e.push(e.pop().slice(0,-1)),e}const rn=n=>{const s=n.source.indexOf(n.before);if(s<0||n.source.indexOf(n.before,s+1)>=0)throw new Error(`改动定位失败：${n.file} 里找不到唯一的插入位置`);return n.source.slice(0,s)+n.insert+n.source.slice(s)},ln=n=>{const s=on(n.file,n.file,n.source,rn(n),"","",{context:3}),e=[];let l=0,t=0;for(const a of s.hunks){let m=a.newStart;for(const i of a.lines){const g=i[0],_=i.slice(1);g==="+"?(l+=1,e.push({kind:"add",text:_,no:m++})):g==="-"?(t+=1,e.push({kind:"del",text:_})):g===" "&&e.push({kind:"same",text:_,no:m++})}}return{lines:e,added:l,removed:t}},an=[{key:"filter",title:"运行记录加一个筛选项「触发方式」",summary:"运营想只看定时触发的运行。只在搜索项清单里加一项。",path:"/flow/runs",edits:[{file:"pages/flow-runs/config.tsx",source:K,before:`    {
      key: "dateRange",`,insert:`    swiftFormItemConfig({
      key: "trigger",
      label: "触发方式",
      render: FormSelect,
      props: {
        clearable: true,
        options: Object.entries(FLOW_RUNS_TRIGGER_LABEL).map(
          ([value, label]) => ({ label, value }),
        ),
      },
    }),
`}],gains:["搜索表单多一个下拉，跟其他条件一起参与查询与重置","条件多了自动折叠进「展开更多」，宽窄两档的列表都有这一项","选中的值随分页一起拼进列表请求体（trigger 字段）"],backend:"列表接口按 trigger 条件筛选（模拟后端里是一行过滤条件）。"},{key:"field",title:"调试入参加一个必填项「目标读者」",summary:"生成前要说明写给谁。只在入参表单的配置里加一项。",path:"/flow/debug",edits:[{file:"pages/flow-debug/config.tsx",source:tn,before:`    {
      key: "simulateFailure",`,insert:`    swiftFormItemConfig({
      key: "audience",
      label: "目标读者",
      render: ElInput,
      props: { clearable: true, placeholder: "如：第一次买的用户" },
      required: true,
    }),
`}],gains:["表单里多一项：标签、上下排布、清空按钮与占位提示","必填星号；失焦和点「开始调试」时校验，没填就在字段下提示，不发请求","通过校验后，值随其他入参一起提交（audience 字段）"],backend:"调试接口接收 audience 入参（不认识的字段可先忽略）。"}],un=()=>{const n={contentCentered:!0,contentMaxWidth:1120},s=an.map(e=>{const l=e.edits.map(t=>({file:t.file,...ln(t)}));return{...e,diffs:l,added:l.reduce((t,a)=>t+a.added,0),removed:l.reduce((t,a)=>t+a.removed,0),view:{title:e.title,showNavigation:!1}}});return{props:n,scenarios:s,meta:"变更成本：两个加字段的场景，改几行（现算）、同时得到哪些行为"}},cn={class:"guide-cost"},fn=T({__name:"Index",setup(n){const s=un();return(e,l)=>(d(),P(x(j),U($(x(s).props)),{default:S(()=>[r("div",cn,[(d(!0),h(I,null,D(x(s).scenarios,t=>(d(),P(x(M),W({key:t.key},{ref_for:!0},t.view),{default:S(()=>[B(en,{scenario:t},null,8,["scenario"])]),_:2},1040))),128))])]),_:1},16))}}),Sn=A(fn,[["__scopeId","data-v-a8bd48b3"]]);export{Sn as default};
