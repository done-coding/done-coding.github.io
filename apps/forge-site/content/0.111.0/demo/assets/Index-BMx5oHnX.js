import{c as N}from"./service-visitor-iFLiYNPk.js";import{d as C,v as E,o as f,a as h,C as _,D as r,u as t,x as n,k as g,e as m,f as D,F as S,A as T,O as A,w as K,c as k,R as G,j as w,b as M,n as y,h as b,Q as O}from"./vue-BvoEwrkf.js";import{_ as L}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{m as q}from"./measure.generated-BInVBX36.js";import{f as U}from"./config-CTPCsvsC.js";import{V}from"./ViewLayout.vue-DQUgzOw1.js";import{A as H}from"./AppPage.vue-D37vGiNw.js";import{_ as z}from"./TabsMain.vue-ThG56ZEq.js";import"./lodash-CubKM1V4.js";import"./use-context-defaults-FGWcrQM_.js";import"./page-registry-CpTDL6VN.js";import"./index-Biyl5yjk.js";import"./service-visitor-DI335bMJ.js";import"./http-response-BmHi5hIG.js";import"./HeightProvider.vue-B_6Nw_U-.js";import"./AutoRefreshGroup.vue-DRgX7NLN.js";import"./ActionBtnGroup.vue-BHH6PEW3.js";import"./id-Bw6jSJYK.js";const j={behaviorView:"这份配置带来的行为",sourceView:"运行记录的源码（只读）",lines:{before:"这一页共 {total} 行：配置 {config}、页面文件 {page}、粘合 {glue}、手写",after:"行。",open:"打开这一页 →"},behaviors:{split:{title:"宽屏分栏，窄屏整表",detail:"视口宽于 1200px 时左列表右详情，列表只放流程、状态、耗时三列；更窄时列表占满、详情从侧边抽屉打开。档位由页面容器判定后交给这个函数，不用自己监听窗口宽度。"},search:{title:"搜索表单",detail:"三项筛选：流程下拉的选项进页时异步拉取，日期选范围；查询、重置、条件多时折叠成「展开更多」，条件和分页一起拼进列表请求。"},list:{title:"分页列表",detail:"按约定的分页形状请求；分页器、加载中、没有数据、请求失败的提示都由列表组件给出。"},refresh:{title:"列表自动刷新",detail:"每 3 秒重查一次，排队中与运行中的记录随之推进；工具栏上有自动刷新开关与手动刷新按钮。"},detail:{title:"选中与详情",detail:"分栏时首条自动选中；详情按选中的 id 取数，标题、上一条 / 下一条、刷新按钮都在页面容器内置的详情外框上。"},deeplink:{title:"地址栏深链",detail:"选中哪一条就写进地址栏 ?id=，带着它进来直接选中。从流程调试点「看这次运行的结果」就是这样到这里的。"},"detail-refresh":{title:"没跑完的详情自动刷新",detail:"这一条还在排队或运行中时打开详情的自动刷新，跑完自动关；开关仍在详情工具条上。"},tabs:{title:"详情三页签",detail:"步骤树、入参出参、耗时三个页签；页面文件只在各页签的插槽里放组件。"},kit:{title:"步骤树与进出料",detail:"步骤树（含并行支）、选中步的进料与输出、整次运行的入参出参，由 forge-kit 的流程组件承接。"},nested:{title:"页签里再嵌一个列表",detail:"每步耗时是一个一次返回的列表，按当前运行的 id 查询，同样只写配置。"}}},F=N("guide-case",j),Q={class:"case-behaviors"},Z={key:0,class:"case-behaviors__lines"},J={class:"case-behaviors__list"},W=["aria-pressed","onClick"],X={class:"case-behaviors__no"},Y={class:"case-behaviors__file"},ee={class:"case-behaviors__detail"},te=C({__name:"CaseBehaviors",props:{behaviors:{},activeKey:{},lines:{},pagePath:{}},emits:["select"],setup(s,{emit:e}){const a=e,{t:i}=F();return(d,p)=>{const l=E("RouterLink");return f(),h("div",Q,[s.lines?(f(),h("p",Z,[_(r(t(i)("lines.before",{total:s.lines.total,config:s.lines.config,page:s.lines.page,glue:s.lines.glue}))+" ",1),n("strong",null,r(s.lines.hand),1),_(" "+r(t(i)("lines.after"))+" ",1),g(l,{to:s.pagePath},{default:m(()=>[_(r(t(i)("lines.open")),1)]),_:1},8,["to"])])):D("",!0),n("ol",J,[(f(!0),h(S,null,T(s.behaviors,(o,u)=>(f(),h("li",{key:o.key},[n("button",{type:"button",class:A(["case-behaviors__item",{"is-active":o.key===s.activeKey}]),"aria-pressed":o.key===s.activeKey,onClick:R=>a("select",o.key)},[n("span",X,r(u+1),1),n("span",null,[n("strong",null,r(o.title),1),n("small",Y,r(o.file==="config"?"config.tsx":"Index.vue"),1),n("span",ee,r(o.detail),1)])],10,W)]))),128))])])}}}),se=L(te,[["__scopeId","data-v-98ae3646"]]),ie=["data-line"],ae={class:"case-source__no"},oe=C({__name:"CaseSource",props:{source:{},highlight:{}},setup(s){const e=s,a=w(),i=k(()=>e.source.replace(/\n$/,"").split(`
`)),d=k(()=>new Set(e.highlight));return K(()=>e.highlight,async p=>{var o;await G();const l=(o=a.value)==null?void 0:o.querySelector(`[data-line="${p[0]}"]`);l&&a.value&&a.value.scrollTo({top:l.offsetTop-a.value.clientHeight/3,behavior:"smooth"})},{immediate:!0}),(p,l)=>(f(),h("div",{ref_key:"scroller",ref:a,class:"case-source"},[n("pre",null,[n("code",null,[(f(!0),h(S,null,T(i.value,(o,u)=>(f(),h("span",{key:u,class:A(["case-source__line",{"is-hit":d.value.has(u+1)}]),"data-line":u+1},[n("span",ae,r(u+1),1),_(r(o||" ")+`
`,1)],10,ie))),128))])])],512))}}),P=L(oe,[["__scopeId","data-v-424bf1e7"]]),ne=`<template>
  <AppPageListDetailLayout v-bind="props">
    <template #top>
      <PathSteps />
    </template>
    <template #detail="{ id, data }">
      <TabsMain v-if="data" v-model="activeTab" :tabs="detailTabs">
        <template #steps>
          <FlowRunBox
            :steps-props="{ steps: data?.steps ?? [] }"
            :io="data?.io"
          />
        </template>
        <template #io>
          <FlowRunIo
            :input="data?.input"
            :output="data?.output"
            :input-title="t('io.input')"
            :output-title="t('io.output')"
            :missing-text="t('io.missing')"
          />
        </template>
        <template #timing>
          <ListLayout v-bind="timingProps" :static-query="{ id: Number(id) }" />
        </template>
      </TabsMain>
    </template>
  </AppPageListDetailLayout>
</template>

<script lang="ts" setup>
import {
  AppPageListDetailLayout,
  ListLayout,
  TabsMain,
} from "@done-coding/forge";
import { FlowRunBox, FlowRunIo } from "@done-coding/forge-kit-flow";
import { PathSteps } from "@/components/business/path";
import { useFlowRunsConfig } from "./config";
import { useFlowRunsLocale } from "./locale";

const { t } = useFlowRunsLocale();

const { props, detailTabs, activeTab, timingProps } = useFlowRunsConfig();
<\/script>
`,v={key:"flow-runs",path:"/flow/runs",sources:{config:U,page:ne},fileNames:{config:"config.tsx",page:"Index.vue"}},le=[{key:"split",file:"config",tokens:['mode: "split" | "sheet"',"columns[mode]"]},{key:"search",file:"config",tokens:["const searchList","getOptions",'"daterange"']},{key:"list",file:"config",tokens:["api: flowRunList",'rowKey: "id"']},{key:"refresh",file:"config",tokens:["isAutoRefresh: true","refreshInterval: 3"]},{key:"detail",file:"config",tokens:["detailApi,","detailTitle"]},{key:"deeplink",file:"config",tokens:['queryKey: "id"']},{key:"detail-refresh",file:"config",tokens:["detailAutoRefresh.value =","showAutoRefresh"]},{key:"tabs",file:"page",tokens:["<TabsMain","<template #steps>","<template #io>","<template #timing>"]},{key:"kit",file:"page",tokens:["<FlowRunBox","<FlowRunIo"]},{key:"nested",file:"page",tokens:['v-bind="timingProps"',":static-query"]}],ce=s=>v.sources[s.file].split(`
`).flatMap((e,a)=>s.tokens.some(i=>e.includes(i))?[a+1]:[]),re=()=>{const{t:s}=F(),e={contentCentered:!1},a=q.pages.find(c=>c.key===v.key),i=le.map(c=>({...c,title:s(`behaviors.${c.key}.title`),detail:s(`behaviors.${c.key}.detail`)})),d=w(i[0].key),p=k(()=>i.find(c=>c.key===d.value)??i[0]),l=w("config"),o=c=>{var x;d.value=c,l.value=((x=i.find(B=>B.key===c))==null?void 0:x.file)??"config"},u=k(()=>p.value.file===l.value?ce(p.value):[]),R={showNavigation:!1},I={showNavigation:!1},$=[{key:"config",title:v.fileNames.config},{key:"page",title:v.fileNames.page}];return{props:e,page:v,lines:a==null?void 0:a.lines,behaviors:i,activeKey:d,activeFile:l,select:o,highlight:u,behaviorView:R,sourceView:I,fileTabs:$,meta:"深案例：运行记录的配置与页面文件并排，逐条标出配置带来的行为"}},pe={class:"guide-case"},ue=C({__name:"Index",setup(s){const e=re(),{activeKey:a,activeFile:i}=e;return(d,p)=>(f(),M(t(H),y(b(t(e).props)),{default:m(()=>[n("div",pe,[g(t(V),y(b(t(e).behaviorView)),{default:m(()=>[g(se,{behaviors:t(e).behaviors,"active-key":t(a),lines:t(e).lines,"page-path":t(e).page.path,onSelect:t(e).select},null,8,["behaviors","active-key","lines","page-path","onSelect"])]),_:1},16),g(t(V),y(b(t(e).sourceView)),{default:m(()=>[g(t(z),{modelValue:t(i),"onUpdate:modelValue":p[0]||(p[0]=l=>O(i)?i.value=l:null),tabs:t(e).fileTabs},{config:m(()=>[g(P,{source:t(e).page.sources.config,highlight:t(e).highlight.value},null,8,["source","highlight"])]),page:m(()=>[g(P,{source:t(e).page.sources.page,highlight:t(e).highlight.value},null,8,["source","highlight"])]),_:1},8,["modelValue","tabs"])]),_:1},16)])]),_:1},16))}}),Te=L(ue,[["__scopeId","data-v-0bfacfa7"]]);export{Te as default};
