# EventInspector / EventInspectorPanel / useEventInspector

> 引入：`import { EventInspector } from "@done-coding/forge-plugin-report";`（安装包 `@done-coding/forge-plugin-report`）
>
> 文中的 `bridge`（示例里也叫 `appCoreBridge`）是应用用 `createCoreBridge` 创建的实例，不是包的导出，见[应用搭建](../../../../../guide/app-setup.md)。

## 定位与上手

在 forge provider 下挂 EventInspector，显式引入本包 style.css；不需要安装 bridge plugin。也可 setup 内 `const ins = useEventInspector({cap:100})` 后把 ins 传给 EventInspectorPanel，宿主自行控制可见性。

## 面板布局

标题行左侧为标题与条数，右侧为收起按钮（✕）；第二行为 module / submodule 筛选与「暂停记录」「清空」；第三行为记录状态说明。事件列表用 forge 的 `InfiniteListView`（卡片模式、虚拟滚动、最新在上），空态走其 `#empty` 插槽，列表区限高滚动。

## 能力边界

使用同一 CORE_BRIDGE_KEY/onEvent/useActivated；无 provider 安静空操作。暂停记录仍保持订阅，收起仍采集；失活、销毁退订。无远端上报/持久化/导出，不新增任何事件。其他订阅者或signal镜像存在时卸载插件不代表总线静默。

## API

EventInspector prop `cap?:number` 仅初始化使用。EventInspectorPanel 必需 prop `ins:EventInspectorController`，面板由调用方控制挂载。hook返回reactive控制器：log（按接收顺序）、filtered、moduleOptions/submoduleOptions、paused/expanded/unread/filterModule/filterSubmodule，以及clear/togglePause/setExpanded/toggleExpanded/setFilterModule/setFilterSubmodule。展开清未读；clear清日志/角标/双筛选；换module清submodule。

默认cap100；非有限/非正回落100，正值取整且至少1、最多1000。每事件独立显示快照含稳定id、module/submodule/event、timestamp以及data/meta/path，三者类型为JSON显示值，不能当BridgeEvent重放。快照限制8层/256节点/每容器32项/每字符串512字符/全树4096字符预算，异常或截断写明marker。保留事件身份与时间；不求值getter、不保留业务对象、函数或DOM。同步订阅仍占业务调用栈，Proxy自定义trap自身耗时无法抢占。

## round1 快照边界修正

二进制视图不做键枚举：TypedArray只摘要长度与最多前32项，ArrayBuffer/DataView只摘要字节数；Date以时间摘要、Error以最多4级原型链的数据描述符查找name/message、以自有描述符查找cause显示（不读stack或业务getter），Map/Set显示类型与size摘要。其他非普通原型对象明确降级，不遍历继承属性。普通对象最多检查32次可枚举键，继承字段也消耗此预算；输出仍受256节点与4096字符预算约束。

限制：JavaScript对象自有键枚举本身可能由引擎先收集键，成本可随对象宽度增长；逐项break不是整个枚举成本恒定的保证。Proxy自己的ownKeys/getPrototypeOf/descriptor等trap执行不可被同步JS抢占；这与插件主动无限跳过继承字段是不同边界。本轮不新增通用serializer或业务自定义toJSON/toString调用。
