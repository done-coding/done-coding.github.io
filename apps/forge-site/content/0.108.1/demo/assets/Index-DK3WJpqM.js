import{d as R,v as N,o as u,a as g,C as k,D as c,x as o,k as d,e as h,f as B,F as T,A,M as I,w as $,c as y,S as D,j as C,b as E,u as s,n as b,h as w,N as K}from"./vue-D8dXwhdX.js";import{_ as x}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{m as M}from"./measure.generated-zTkH5vyg.js";import{f as q}from"./config-DTVxLNVA.js";import{V as P}from"./ViewLayout.vue-CjlfGOGm.js";import{A as G}from"./AppPage.vue-BxEE-2my.js";import{_ as O}from"./TabsMain.vue-BWmyu_6M.js";import"./service-visitor-B5REDuQ5.js";import"./lodash-CubKM1V4.js";import"./HeightProvider.vue-DoXo5gnd.js";import"./index-Cx9kL4j8.js";import"./service-visitor-DmwGWqGq.js";import"./http-response-BmHi5hIG.js";import"./AutoRefreshGroup.vue-T5SwoAgo.js";import"./ActionBtn.vue-DfBuY8tQ.js";import"./slot-region-9DnMhBW_.js";import"./use-context-defaults-B_BCQIJy.js";import"./ActionBtnGroup.vue-C1Bi9szE.js";import"./id-Bw6jSJYK.js";const U={class:"case-behaviors"},z={key:0,class:"case-behaviors__lines"},H={class:"case-behaviors__list"},j=["aria-pressed","onClick"],J={class:"case-behaviors__no"},Q={class:"case-behaviors__file"},W={class:"case-behaviors__detail"},X=R({__name:"CaseBehaviors",props:{behaviors:{},activeKey:{},lines:{},pagePath:{}},emits:["select"],setup(t,{emit:e}){const i=e;return(n,l)=>{const r=N("RouterLink");return u(),g("div",U,[t.lines?(u(),g("p",z,[k(" 这一页共 "+c(t.lines.total)+" 行：配置 "+c(t.lines.config)+"、页面文件 "+c(t.lines.page)+"、粘合 "+c(t.lines.glue)+"、手写 ",1),o("strong",null,c(t.lines.hand),1),l[1]||(l[1]=k(" 行。 ",-1)),d(r,{to:t.pagePath},{default:h(()=>[...l[0]||(l[0]=[k("打开这一页 →",-1)])]),_:1},8,["to"])])):B("",!0),o("ol",H,[(u(!0),g(T,null,A(t.behaviors,(a,p)=>(u(),g("li",{key:a.key},[o("button",{type:"button",class:I(["case-behaviors__item",{"is-active":a.key===t.activeKey}]),"aria-pressed":a.key===t.activeKey,onClick:f=>i("select",a.key)},[o("span",J,c(p+1),1),o("span",null,[o("strong",null,c(a.title),1),o("small",Q,c(a.file==="config"?"config.tsx":"Index.vue"),1),o("span",W,c(a.detail),1)])],10,j)]))),128))])])}}}),Y=x(X,[["__scopeId","data-v-b3c12b9e"]]),Z=["data-line"],ee={class:"case-source__no"},te=R({__name:"CaseSource",props:{source:{},highlight:{}},setup(t){const e=t,i=C(),n=y(()=>e.source.replace(/\n$/,"").split(`
`)),l=y(()=>new Set(e.highlight));return $(()=>e.highlight,async r=>{var p;await D();const a=(p=i.value)==null?void 0:p.querySelector(`[data-line="${r[0]}"]`);a&&i.value&&i.value.scrollTo({top:a.offsetTop-i.value.clientHeight/3,behavior:"smooth"})},{immediate:!0}),(r,a)=>(u(),g("div",{ref_key:"scroller",ref:i,class:"case-source"},[o("pre",null,[o("code",null,[(u(!0),g(T,null,A(n.value,(p,f)=>(u(),g("span",{key:f,class:I(["case-source__line",{"is-hit":l.value.has(f+1)}]),"data-line":f+1},[o("span",ee,c(f+1),1),k(c(p||" ")+`
`,1)],10,Z))),128))])])],512))}}),S=x(te,[["__scopeId","data-v-424bf1e7"]]),se=`<template>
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
            input-title="运行入参"
            output-title="运行出参"
            missing-text="没有出参（运行未结束或失败）"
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

const { props, detailTabs, activeTab, timingProps } = useFlowRunsConfig();
<\/script>
`,_={key:"flow-runs",path:"/flow/runs",sources:{config:q,page:se},fileNames:{config:"config.tsx",page:"Index.vue"}},v=[{key:"split",title:"宽屏分栏，窄屏整表",detail:"视口宽于 1200px 时左列表右详情，列表只放流程、状态、耗时三列；更窄时列表占满、详情从侧边抽屉打开。档位由页面容器判定后交给这个函数，不用自己监听窗口宽度。",file:"config",tokens:['mode: "split" | "sheet"',"columns[mode]"]},{key:"search",title:"搜索表单",detail:"三项筛选：流程下拉的选项进页时异步拉取，日期选范围；查询、重置、条件多时折叠成「展开更多」，条件和分页一起拼进列表请求。",file:"config",tokens:["const searchList","getOptions",'"daterange"']},{key:"list",title:"分页列表",detail:"按约定的分页形状请求；分页器、加载中、没有数据、请求失败的提示都由列表组件给出。",file:"config",tokens:["api: flowRunList",'rowKey: "id"']},{key:"refresh",title:"列表自动刷新",detail:"每 3 秒重查一次，排队中与运行中的记录随之推进；工具栏上有自动刷新开关与手动刷新按钮。",file:"config",tokens:["isAutoRefresh: true","refreshInterval: 3"]},{key:"detail",title:"选中与详情",detail:"分栏时首条自动选中；详情按选中的 id 取数，标题、上一条 / 下一条、刷新按钮都在页面容器内置的详情外框上。",file:"config",tokens:["detailApi,","detailTitle"]},{key:"deeplink",title:"地址栏深链",detail:"选中哪一条就写进地址栏 ?id=，带着它进来直接选中。从流程调试点「看这次运行的结果」就是这样到这里的。",file:"config",tokens:['queryKey: "id"']},{key:"detail-refresh",title:"没跑完的详情自动刷新",detail:"这一条还在排队或运行中时打开详情的自动刷新，跑完自动关；开关仍在详情工具条上。",file:"config",tokens:["detailAutoRefresh.value =","showAutoRefresh"]},{key:"tabs",title:"详情三页签",detail:"步骤树、入参出参、耗时三个页签；页面文件只在各页签的插槽里放组件。",file:"page",tokens:["<TabsMain","<template #steps>","<template #io>","<template #timing>"]},{key:"kit",title:"步骤树与进出料",detail:"步骤树（含并行支）、选中步的进料与输出、整次运行的入参出参，由 forge-kit 的流程组件承接。",file:"page",tokens:["<FlowRunBox","<FlowRunIo"]},{key:"nested",title:"页签里再嵌一个列表",detail:"每步耗时是一个一次返回的列表，按当前运行的 id 查询，同样只写配置。",file:"page",tokens:['v-bind="timingProps"',":static-query"]}],ie=t=>_.sources[t.file].split(`
`).flatMap((e,i)=>t.tokens.some(n=>e.includes(n))?[i+1]:[]),ae=()=>{const t={contentCentered:!1},e=M.pages.find(m=>m.key===_.key),i=C(v[0].key),n=y(()=>v.find(m=>m.key===i.value)??v[0]),l=C("config"),r=m=>{var L;i.value=m,l.value=((L=v.find(F=>F.key===m))==null?void 0:L.file)??"config"},a=y(()=>n.value.file===l.value?ie(n.value):[]),p={title:"这份配置带来的行为",showNavigation:!1},f={title:"运行记录的源码（只读）",showNavigation:!1},V=[{key:"config",title:_.fileNames.config},{key:"page",title:_.fileNames.page}];return{props:t,page:_,lines:e==null?void 0:e.lines,behaviors:v,activeKey:i,activeFile:l,select:r,highlight:a,behaviorView:p,sourceView:f,fileTabs:V,meta:"深案例：运行记录的配置与页面文件并排，逐条标出配置带来的行为"}},oe={class:"guide-case"},ne=R({__name:"Index",setup(t){const e=ae(),{activeKey:i,activeFile:n}=e;return(l,r)=>(u(),E(s(G),b(w(s(e).props)),{default:h(()=>[o("div",oe,[d(s(P),b(w(s(e).behaviorView)),{default:h(()=>[d(Y,{behaviors:s(e).behaviors,"active-key":s(i),lines:s(e).lines,"page-path":s(e).page.path,onSelect:s(e).select},null,8,["behaviors","active-key","lines","page-path","onSelect"])]),_:1},16),d(s(P),b(w(s(e).sourceView)),{default:h(()=>[d(s(O),{modelValue:s(n),"onUpdate:modelValue":r[0]||(r[0]=a=>K(n)?n.value=a:null),tabs:s(e).fileTabs},{config:h(()=>[d(S,{source:s(e).page.sources.config,highlight:s(e).highlight.value},null,8,["source","highlight"])]),page:h(()=>[d(S,{source:s(e).page.sources.page,highlight:s(e).highlight.value},null,8,["source","highlight"])]),_:1},8,["modelValue","tabs"])]),_:1},16)])]),_:1},16))}}),Le=x(ne,[["__scopeId","data-v-0bfacfa7"]]);export{Le as default};
