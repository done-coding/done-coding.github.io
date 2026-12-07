# 事件观察

> 文档定位：说明 · 本族包含公开 EventInspector、EventInspectorPanel 与 useEventInspector；详细 API 见 docs/README-EventInspector.md。只观察 forge 已发出的事件，不产生业务事件。

## round1 快照边界修正

二进制视图不做键枚举：TypedArray只摘要长度与最多前32项，ArrayBuffer/DataView只摘要字节数；Date以时间摘要、Error以最多4级原型链的数据描述符查找name/message、以自有描述符查找cause显示（不读stack或业务getter），Map/Set显示类型与size摘要。其他非普通原型对象明确降级，不遍历继承属性。普通对象最多检查32次可枚举键，继承字段也消耗此预算；输出仍受256节点与4096字符预算约束。

限制：JavaScript对象自有键枚举本身可能由引擎先收集键，成本可随对象宽度增长；逐项break不是整个枚举成本恒定的保证。Proxy自己的ownKeys/getPrototypeOf/descriptor等trap执行不可被同步JS抢占；这与插件主动无限跳过继承字段是不同边界。本轮不新增通用serializer或业务自定义toJSON/toString调用。
