import{_ as m,F as u,K as B,e as C,l as v,b as S,a as D,q as T,t as z,g as F,s as P,H as E,G as A,z as _}from"./mermaid.core-B0WXDFZp-D5P5xGrZ.js";import{p as W}from"./chunk-4BX2VUAB-AWtG75oi-CtirES0E.js";import{p as N}from"./treemap-75Q7IDZK-BVE2z8EB-D1JMq1oA.js";import"./service-visitor-DPp06TsM.js";import"./vue-jvGZ_r-D.js";import"./lodash-B-H3S7zu.js";import"./AiMarkdownRender.vue-i58fVDrX.js";import"./sender-input-D1-dGbsu.js";import"./_plugin-vue_export-helper-CaJ_vi0G.js";import"./AiDialogue.vue-Ch6QOhms.js";import"./sse-BDk7kW50.js";import"./AiConfigProvider.vue-BA_3Fq0k.js";import"./refs-BeyYFJDx-B1ll7xxg.js";import"./_baseUniq-CuM2RS0h-CL37TuEj.js";import"./min-cDCw1MM3-Bh4cxPT3.js";import"./clone-CYku6Kza-D417tdBR.js";var b,L=E.packet,w=(b=class{constructor(){this.packet=[],this.setAccTitle=S,this.getAccTitle=D,this.setDiagramTitle=T,this.getDiagramTitle=z,this.getAccDescription=F,this.setAccDescription=P}getConfig(){const t=u({...L,...A().packet});return t.showBits&&(t.paddingY+=10),t}getPacket(){return this.packet}pushWord(t){t.length>0&&this.packet.push(t)}clear(){_(),this.packet=[]}},m(b,"PacketDB"),b),M=1e4,Y=m((t,e)=>{W(t,e);let o=-1,r=[],n=1;const{bitsPerRow:l}=e.getConfig();for(let{start:a,end:i,bits:c,label:d}of t.blocks){if(a!==void 0&&i!==void 0&&i<a)throw new Error(`Packet block ${a} - ${i} is invalid. End must be greater than start.`);if(a??(a=o+1),a!==o+1)throw new Error(`Packet block ${a} - ${i??a} is not contiguous. It should start from ${o+1}.`);if(c===0)throw new Error(`Packet block ${a} is invalid. Cannot have a zero bit field.`);for(i??(i=a+(c??1)-1),c??(c=i-a+1),o=i,v.debug(`Packet block ${a} - ${o} with label ${d}`);r.length<=l+1&&e.getPacket().length<M;){const[p,s]=G({start:a,end:i,bits:c,label:d},n,l);if(r.push(p),p.end+1===n*l&&(e.pushWord(r),r=[],n++),!s)break;({start:a,end:i,bits:c,label:d}=s)}}e.pushWord(r)},"populate"),G=m((t,e,o)=>{if(t.start===void 0)throw new Error("start should have been set during first phase");if(t.end===void 0)throw new Error("end should have been set during first phase");if(t.start>t.end)throw new Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=e*o)return[t,void 0];const r=e*o-1,n=e*o;return[{start:t.start,end:r,label:t.label,bits:r-t.start},{start:n,end:t.end,label:t.label,bits:t.end-n}]},"getNextFittingBlock"),x={parser:{yy:void 0},parse:m(async t=>{var e;const o=await N("packet",t),r=(e=x.parser)==null?void 0:e.yy;if(!(r instanceof w))throw new Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");v.debug(o),Y(o,r)},"parse")},H=m((t,e,o,r)=>{const n=r.db,l=n.getConfig(),{rowHeight:a,paddingY:i,bitWidth:c,bitsPerRow:d}=l,p=n.getPacket(),s=n.getDiagramTitle(),h=a+i,g=h*(p.length+1)-(s?0:a),k=c*d+2,f=B(e);f.attr("viewbox",`0 0 ${k} ${g}`),C(f,g,k,l.useMaxWidth);for(const[y,$]of p.entries())I(f,$,y,l);f.append("text").text(s).attr("x",k/2).attr("y",g-h/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),I=m((t,e,o,{rowHeight:r,paddingX:n,paddingY:l,bitWidth:a,bitsPerRow:i,showBits:c})=>{const d=t.append("g"),p=o*(r+l)+l;for(const s of e){const h=s.start%i*a+1,g=(s.end-s.start+1)*a-n;if(d.append("rect").attr("x",h).attr("y",p).attr("width",g).attr("height",r).attr("class","packetBlock"),d.append("text").attr("x",h+g/2).attr("y",p+r/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(s.label),!c)continue;const k=s.end===s.start,f=p-2;d.append("text").attr("x",h+(k?g/2:0)).attr("y",f).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",k?"middle":"start").text(s.start),k||d.append("text").attr("x",h+g).attr("y",f).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(s.end)}},"drawWord"),K={draw:H},O={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},j=m(({packet:t}={})=>{const e=u(O,t);return`
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`},"styles"),lt={parser:x,get db(){return new w},renderer:K,styles:j};export{lt as diagram};
