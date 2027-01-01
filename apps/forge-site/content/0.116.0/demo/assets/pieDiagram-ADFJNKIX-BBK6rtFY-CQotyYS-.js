import{g as j,s as q,a as H,b as K,t as Q,q as Z,_ as u,l as F,c as J,F as X,K as Y,a4 as tt,e as et,z as at,H as rt,Q as S,aE as nt,T as z}from"./mermaid.core-B0WXDFZp-D5P5xGrZ.js";import{p as it}from"./chunk-4BX2VUAB-AWtG75oi-CtirES0E.js";import{p as ot}from"./treemap-75Q7IDZK-BVE2z8EB-D1JMq1oA.js";import{d as I}from"./arc-DKxWWLDg-e5KsLSmT.js";import{o as st}from"./ordinal-DSZU4PqD-DOFoVEQk.js";import"./service-visitor-DPp06TsM.js";import"./vue-jvGZ_r-D.js";import"./lodash-B-H3S7zu.js";import"./AiMarkdownRender.vue-i58fVDrX.js";import"./sender-input-D1-dGbsu.js";import"./_plugin-vue_export-helper-CaJ_vi0G.js";import"./AiDialogue.vue-Ch6QOhms.js";import"./sse-BDk7kW50.js";import"./AiConfigProvider.vue-BA_3Fq0k.js";import"./refs-BeyYFJDx-B1ll7xxg.js";import"./_baseUniq-CuM2RS0h-CL37TuEj.js";import"./min-cDCw1MM3-Bh4cxPT3.js";import"./clone-CYku6Kza-D417tdBR.js";import"./init-ZxktEp_H-Gi6I4Gst.js";function lt(t,a){return a<t?-1:a>t?1:a>=t?0:NaN}function ct(t){return t}function pt(){var t=ct,a=lt,f=null,x=S(0),o=S(z),l=S(0);function s(e){var n,c=(e=nt(e)).length,d,y,v=0,p=new Array(c),i=new Array(c),m=+x.apply(this,arguments),w=Math.min(z,Math.max(-z,o.apply(this,arguments)-m)),h,C=Math.min(Math.abs(w)/c,l.apply(this,arguments)),$=C*(w<0?-1:1),g;for(n=0;n<c;++n)(g=i[p[n]=n]=+t(e[n],n,e))>0&&(v+=g);for(a!=null?p.sort(function(A,D){return a(i[A],i[D])}):f!=null&&p.sort(function(A,D){return f(e[A],e[D])}),n=0,y=v?(w-c*$)/v:0;n<c;++n,m=h)d=p[n],g=i[d],h=m+(g>0?g*y:0)+$,i[d]={data:e[d],index:n,value:g,startAngle:m,endAngle:h,padAngle:C};return i}return s.value=function(e){return arguments.length?(t=typeof e=="function"?e:S(+e),s):t},s.sortValues=function(e){return arguments.length?(a=e,f=null,s):a},s.sort=function(e){return arguments.length?(f=e,a=null,s):f},s.startAngle=function(e){return arguments.length?(x=typeof e=="function"?e:S(+e),s):x},s.endAngle=function(e){return arguments.length?(o=typeof e=="function"?e:S(+e),s):o},s.padAngle=function(e){return arguments.length?(l=typeof e=="function"?e:S(+e),s):l},s}var ut=rt.pie,G={sections:new Map,showData:!1},T=G.sections,N=G.showData,dt=structuredClone(ut),gt=u(()=>structuredClone(dt),"getConfig"),ft=u(()=>{T=new Map,N=G.showData,at()},"clear"),mt=u(({label:t,value:a})=>{if(a<0)throw new Error(`"${t}" has invalid value: ${a}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);T.has(t)||(T.set(t,a),F.debug(`added new section: ${t}, with value: ${a}`))},"addSection"),ht=u(()=>T,"getSections"),vt=u(t=>{N=t},"setShowData"),St=u(()=>N,"getShowData"),L={getConfig:gt,clear:ft,setDiagramTitle:Z,getDiagramTitle:Q,setAccTitle:K,getAccTitle:H,setAccDescription:q,getAccDescription:j,addSection:mt,getSections:ht,setShowData:vt,getShowData:St},xt=u((t,a)=>{it(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),yt={parse:u(async t=>{const a=await ot("pie",t);F.debug(a),xt(a,L)},"parse")},wt=u(t=>`
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`,"getStyles"),At=wt,Dt=u(t=>{const a=[...t.values()].reduce((o,l)=>o+l,0),f=[...t.entries()].map(([o,l])=>({label:o,value:l})).filter(o=>o.value/a*100>=1).sort((o,l)=>l.value-o.value);return pt().value(o=>o.value)(f)},"createPieArcs"),Ct=u((t,a,f,x)=>{F.debug(`rendering pie chart
`+t);const o=x.db,l=J(),s=X(o.getConfig(),l.pie),e=40,n=18,c=4,d=450,y=d,v=Y(a),p=v.append("g");p.attr("transform","translate("+y/2+","+d/2+")");const{themeVariables:i}=l;let[m]=tt(i.pieOuterStrokeWidth);m??(m=2);const w=s.textPosition,h=Math.min(y,d)/2-e,C=I().innerRadius(0).outerRadius(h),$=I().innerRadius(h*w).outerRadius(h*w);p.append("circle").attr("cx",0).attr("cy",0).attr("r",h+m/2).attr("class","pieOuterCircle");const g=o.getSections(),A=Dt(g),D=[i.pie1,i.pie2,i.pie3,i.pie4,i.pie5,i.pie6,i.pie7,i.pie8,i.pie9,i.pie10,i.pie11,i.pie12];let E=0;g.forEach(r=>{E+=r});const W=A.filter(r=>(r.data.value/E*100).toFixed(0)!=="0"),b=st(D);p.selectAll("mySlices").data(W).enter().append("path").attr("d",C).attr("fill",r=>b(r.data.label)).attr("class","pieCircle"),p.selectAll("mySlices").data(W).enter().append("text").text(r=>(r.data.value/E*100).toFixed(0)+"%").attr("transform",r=>"translate("+$.centroid(r)+")").style("text-anchor","middle").attr("class","slice"),p.append("text").text(o.getDiagramTitle()).attr("x",0).attr("y",-400/2).attr("class","pieTitleText");const O=[...g.entries()].map(([r,M])=>({label:r,value:M})),k=p.selectAll(".legend").data(O).enter().append("g").attr("class","legend").attr("transform",(r,M)=>{const R=n+c,B=R*O.length/2,V=12*n,U=M*R-B;return"translate("+V+","+U+")"});k.append("rect").attr("width",n).attr("height",n).style("fill",r=>b(r.label)).style("stroke",r=>b(r.label)),k.append("text").attr("x",n+c).attr("y",n-c).text(r=>o.getShowData()?`${r.label} [${r.value}]`:r.label);const _=Math.max(...k.selectAll("text").nodes().map(r=>(r==null?void 0:r.getBoundingClientRect().width)??0)),P=y+e+n+c+_;v.attr("viewBox",`0 0 ${P} ${d}`),et(v,d,P,s.useMaxWidth)},"draw"),$t={draw:Ct},jt={parser:yt,db:L,renderer:$t,styles:At};export{jt as diagram};
