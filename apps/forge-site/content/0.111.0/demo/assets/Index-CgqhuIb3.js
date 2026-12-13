import{c as G}from"./service-visitor-iFLiYNPk.js";import{d as E,v as K,o as m,a as y,x as l,D as f,u as g,F as L,A as C,k as B,e as D,C as P,O as W,b as S,m as $,n as q,h as H}from"./vue-BvoEwrkf.js";import{_ as N}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{f as M}from"./config-CTPCsvsC.js";import{d as T}from"./line-SELG1YgQ.js";import{V as j}from"./ViewLayout.vue-DQUgzOw1.js";import{A as z}from"./AppPage.vue-D37vGiNw.js";import"./lodash-CubKM1V4.js";import"./use-context-defaults-FGWcrQM_.js";import"./page-registry-CpTDL6VN.js";import"./index-Biyl5yjk.js";import"./service-visitor-DI335bMJ.js";import"./http-response-BmHi5hIG.js";import"./HeightProvider.vue-B_6Nw_U-.js";import"./AutoRefreshGroup.vue-DRgX7NLN.js";import"./ActionBtnGroup.vue-BHH6PEW3.js";const U={count:{lines:"行，删 {removed} 行",files:"改 {n} 个文件，都是配置"},gainsTitle:"同时自动得到",backend:"后端：{text}",open:"看这一页 →",scenarios:{filter:{title:"运行记录加一个筛选项「触发方式」",summary:"运营想只看定时触发的运行。只在搜索项清单里加一项。",gains:{search:"搜索表单多一个下拉，跟其他条件一起参与查询与重置",collapse:"条件多了自动折叠进「展开更多」，宽窄两档的列表都有这一项",request:"选中的值随分页一起拼进列表请求体（trigger 字段）"},backend:"列表接口按 trigger 条件筛选（模拟后端里是一行过滤条件）。"},field:{title:"调试入参加一个必填项「目标读者」",summary:"生成前要说明写给谁。只在入参表单的配置里加一项。",gains:{item:"表单里多一项：标签、上下排布、清空按钮与占位提示",validate:"必填星号；失焦和点「开始调试」时校验，没填就在字段下提示，不发请求",submit:"通过校验后，值随其他入参一起提交（audience 字段）"},backend:"调试接口接收 audience 入参（不认识的字段可先忽略）。"}}},V=G("guide-cost",U),Q={class:"cost-scenario"},Z={class:"cost-scenario__summary"},J={class:"cost-scenario__facts"},X={class:"cost-scenario__count"},Y={class:"cost-scenario__gains"},nn={class:"cost-scenario__backend"},en={class:"cost-scenario__no"},tn={class:"cost-scenario__mark"},on=E({__name:"CostScenario",props:{scenario:{}},setup(n){const{t:e}=V();return(t,i)=>{const o=K("RouterLink");return m(),y("div",Q,[l("p",Z,f(n.scenario.summary),1),l("div",J,[l("div",X,[l("strong",null,"+"+f(n.scenario.added),1),l("span",null,f(g(e)("count.lines",{removed:n.scenario.removed})),1),l("small",null,f(g(e)("count.files",{n:n.scenario.diffs.length})),1)]),l("div",Y,[l("p",null,f(g(e)("gainsTitle")),1),l("ul",null,[(m(!0),y(L,null,C(n.scenario.gains,a=>(m(),y("li",{key:a},f(a),1))),128))]),l("p",nn,f(g(e)("backend",{text:n.scenario.backend})),1)])]),(m(!0),y(L,null,C(n.scenario.diffs,a=>(m(),y("figure",{key:a.file,class:"cost-scenario__diff"},[l("figcaption",null,[l("code",null,f(a.file),1),B(o,{to:n.scenario.path},{default:D(()=>[P(f(g(e)("open")),1)]),_:1},8,["to"])]),l("pre",null,[(m(!0),y(L,null,C(a.lines,(u,r)=>(m(),y("span",{key:r,class:W(["cost-scenario__line",`is-${u.kind}`])},[l("span",en,f(u.no??""),1),l("span",tn,f(u.kind==="add"?"+":u.kind==="del"?"-":" "),1),P(f(u.text||" ")+`
`,1)],2))),128))])]))),128))])}}}),sn=N(on,[["__scopeId","data-v-763ebc70"]]),rn=`import { computed, ref, shallowRef } from "vue";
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
} from "@/api/flow-runs";
import { useFlowDebugLocale } from "./locale";

const FLOW_DEBUG_LOG_TAG: Record<
  FlowRunDebugLog["level"],
  "info" | "success" | "danger"
> = {
  info: "info",
  success: "success",
  error: "danger",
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
  const { t } = useFlowDebugLocale();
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
      label: t("form.flow"),
      init: flowDebugInitialFlow(handlers.flowId()),
      render: FormSelect,
      props: {
        placeholder: t("form.flowPlaceholder"),
        getOptions: () =>
          flowRunFlowAll().then((flows) =>
            flows.map((flow) => ({ label: flow.name, value: flow.id })),
          ),
      },
      rules: [{ required: true, message: t("form.flowRequired") }],
    }),
    swiftFormItemConfig({
      key: "topic",
      label: t("form.topic"),
      init: t("form.topicInit"),
      render: ElInput,
      props: {
        clearable: true,
        maxlength: 40,
        placeholder: t("form.topicPlaceholder"),
      },
      required: true,
    }),
    swiftFormItemConfig({
      key: "tone",
      label: t("form.tone"),
      init: t("form.tones.relaxed"),
      render: FormSelect,
      props: {
        options: [
          t("form.tones.relaxed"),
          t("form.tones.formal"),
          t("form.tones.humorous"),
        ].map((tone) => ({
          label: tone,
          value: tone,
        })),
      },
    }),
    {
      key: "length",
      label: t("form.length"),
      init: 800,
      render: ElInputNumber,
      props: { min: 200, max: 3000, step: 100 },
    },
    {
      key: "simulateFailure",
      label: t("form.simulateFailure"),
      init: () => false,
      tip: t("form.simulateFailureTip"),
      render: (vModelSugar) => <ElSwitch {...vModelSugar} />,
    },
  ];

  const launchView = {
    title: t("launchTitle"),
    // 只作容器：标题位，不拉数
    showNavigation: false,
  } satisfies ViewLayoutProps;

  const launchForm = {
    list: formList,
    labelPosition: "top" as const,
    submitText: t("form.submit"),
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
      label: t("toolbar.step"),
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
      label: t("toolbar.resume"),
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
      label: t("toolbar.openRun"),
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
        ? t("runTitle", {
            flow: current.flowName,
            id: current.runId,
            status: t(\`status.\${current.status}\`),
            done: current.doneCount,
            total: current.total,
          })
        : t("runTitleEmpty"),
      leftExtraButtons: toolbarButtons,
      showNavigation: false,
    };
  });

  const stepsProps = (data?: FlowRunDebugState): FlowRunStepsProps => ({
    steps: data?.steps ?? [],
    emptyText: t("stepsEmpty"),
  });

  // ── 右栏：单步日志 ─────────────────────────────────────────────────

  const logColumns: ElTableColumnProps<FlowRunDebugLog>[] = [
    { prop: "at", label: t("log.at"), width: 82 },
    {
      prop: "text",
      label: t("log.text"),
      minWidth: 160,
      render: ({ row }) => (
        <span>
          <ElTag
            type={FLOW_DEBUG_LOG_TAG[row.level]}
            size="small"
            disableTransitions
          >
            {t(\`logLevel.\${row.level}\`)}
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
        title: t("log.title"),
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
`;function ln(n,e,t,i,o,a,u){let r;u?typeof u=="function"?r={callback:u}:r=u:r={},typeof r.context>"u"&&(r.context=4);const w=r.context;if(r.newlineIsToken)throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");if(r.callback){const{callback:h}=r;T(t,i,Object.assign(Object.assign({},r),{callback:_=>{const x=v(_);h(x)}}))}else return v(T(t,i,r));function v(h){if(!h)return;h.push({value:"",lines:[]});function _(c){return c.map(function(s){return" "+s})}const x=[];let k=0,F=0,b=[],R=1,I=1;for(let c=0;c<h.length;c++){const s=h[c],d=s.lines||an(s.value);if(s.lines=d,s.added||s.removed){if(!k){const p=h[c-1];k=R,F=I,p&&(b=w>0?_(p.lines.slice(-w)):[],k-=b.length,F-=b.length)}for(const p of d)b.push((s.added?"+":"-")+p);s.added?I+=d.length:R+=d.length}else{if(k)if(d.length<=w*2&&c<h.length-2)for(const p of _(d))b.push(p);else{const p=Math.min(d.length,w);for(const O of _(d.slice(0,p)))b.push(O);const A={oldStart:k,oldLines:R-k+p,newStart:F,newLines:I-F+p,lines:b};x.push(A),k=0,F=0,b=[]}R+=d.length,I+=d.length}}for(const c of x)for(let s=0;s<c.lines.length;s++)c.lines[s].endsWith(`
`)?c.lines[s]=c.lines[s].slice(0,-1):(c.lines.splice(s+1,0,"\\ No newline at end of file"),s++);return{oldFileName:n,newFileName:e,oldHeader:o,newHeader:a,hunks:x}}}function an(n){const e=n.endsWith(`
`),t=n.split(`
`).map(i=>i+`
`);return e?t.pop():t.push(t.pop().slice(0,-1)),t}const un=n=>{const e=n.source.indexOf(n.before);if(e<0||n.source.indexOf(n.before,e+1)>=0)throw new Error(`改动定位失败：${n.file} 里找不到唯一的插入位置`);return n.source.slice(0,e)+n.insert+n.source.slice(e)},cn=n=>{const e=ln(n.file,n.file,n.source,un(n),"","",{context:3}),t=[];let i=0,o=0;for(const a of e.hunks){let u=a.newStart;for(const r of a.lines){const w=r[0],v=r.slice(1);w==="+"?(i+=1,t.push({kind:"add",text:v,no:u++})):w==="-"?(o+=1,t.push({kind:"del",text:v})):w===" "&&t.push({kind:"same",text:v,no:u++})}}return{lines:t,added:i,removed:o}},fn=()=>{const{t:n}=V();return[{key:"filter",title:n("scenarios.filter.title"),summary:n("scenarios.filter.summary"),path:"/flow/runs",edits:[{file:"pages/flow-runs/config.tsx",source:M,before:`    {
      key: "dateRange",`,insert:`    swiftFormItemConfig({
      key: "trigger",
      label: t("columns.trigger"),
      render: FormSelect,
      props: {
        clearable: true,
        options: (["manual", "schedule", "api", "debug"] as const).map(
          (value) => ({ label: t(\`trigger.\${value}\`), value }),
        ),
      },
    }),
`}],gains:[n("scenarios.filter.gains.search"),n("scenarios.filter.gains.collapse"),n("scenarios.filter.gains.request")],backend:n("scenarios.filter.backend")},{key:"field",title:n("scenarios.field.title"),summary:n("scenarios.field.summary"),path:"/flow/debug",edits:[{file:"pages/flow-debug/config.tsx",source:rn,before:`    {
      key: "simulateFailure",`,insert:`    swiftFormItemConfig({
      key: "audience",
      label: t("form.audience"),
      render: ElInput,
      props: { clearable: true, placeholder: t("form.audiencePlaceholder") },
      required: true,
    }),
`}],gains:[n("scenarios.field.gains.item"),n("scenarios.field.gains.validate"),n("scenarios.field.gains.submit")],backend:n("scenarios.field.backend")}]},dn=()=>{const n={contentCentered:!0,contentMaxWidth:1120},e=fn().map(t=>{const i=t.edits.map(o=>({file:o.file,...cn(o)}));return{...t,diffs:i,added:i.reduce((o,a)=>o+a.added,0),removed:i.reduce((o,a)=>o+a.removed,0),view:{title:t.title,showNavigation:!1}}});return{props:n,scenarios:e,meta:"变更成本：两个加字段的场景，改几行（现算）、同时得到哪些行为"}},pn={class:"guide-cost"},mn=E({__name:"Index",setup(n){const e=dn();return(t,i)=>(m(),S(g(z),q(H(g(e).props)),{default:D(()=>[l("div",pn,[(m(!0),y(L,null,C(g(e).scenarios,o=>(m(),S(g(j),$({key:o.key},{ref_for:!0},o.view),{default:D(()=>[B(sn,{scenario:o},null,8,["scenario"])]),_:2},1040))),128))])]),_:1},16))}}),Sn=N(mn,[["__scopeId","data-v-a8bd48b3"]]);export{Sn as default};
