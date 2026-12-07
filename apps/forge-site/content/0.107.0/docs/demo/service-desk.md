# 坐席工作台

「我要做类似的产品」入口下的「处理一次访客咨询」（`/service/desk`），人工客服坐席的接待台。排队中的访客先由智能助手答过、再转人工，进门选中的第一条就带着前情。左栏是排队中与进行中的会话，自动刷新，等待时长随轮询变化；选中一条，右侧是会话区：消息自动刷新、快捷回复填进输入框、Enter 发送；工具条可转接给其他坐席或写备注结束会话；页面右栏是访客资料与历史工单。后端是浏览器里的模拟后端（MSW 内存数据），访客的回复是坐席发言后由模拟后端过一会儿补的一句固定话术，不具备真实客服系统的接入、分配与消息推送能力。

- 页面级组件选 `AppPageListDetailLayout`，`mode` 固定分栏：接待时队列与会话要同时看见。
- 没传 `detailApi`：会话区自带取数（`ViewLayout` 拉消息、开自动刷新），列表项本身就是会话概要。
- 消息展示与输入复用 agent kit 的受控原语 `AiMessageList` + `AiSender`（不碰 IndexedDB 与 SSE），坐席自己的话放在 kit 的 user 位靠右，访客与系统提示靠左。
- 身份：回复、转接、结束要 `serviceReply` 权限码。输入区用 `v-permission` 指令隐藏；工具条按钮是 `ActionBtnGroup` 配置，配置项没有权限键，用 `show` 按权限过滤。
- 转接、结束备注只有本页用，是页面私有弹窗：配置的 `modals` 交给页面容器，页面文件经 `v-model:modalRemote` 拿遥控器（`definePageModal` 声明、本页名字表 `PageModalMap`，页面文件用 `usePageModalRemote` 取遥控器与受检的 `open`，名字写错类型检查即报），按会话区自己的窄接口 `ServiceDeskConversationHandlers` 实现后直接经属性交给会话区（不经页面配置转交）。

- 消息列表的自动滚到底照常开着：kit 的消息列表在受控换成只有一条消息的数据时报错的问题已在本批修掉（需求池 2s95wc 第 8 条）。智能助手的话在左侧，加粗前缀区分（kit 没有人与人对话的消息形态，第 7 条）。
- 没登录时输入区的位置是一句提示加「去登录」（登录后带回本页）：回复与结束会话要坐席身份。
- 列表每 3 秒刷新会让页面（连同弹窗架子）重渲染；弹窗打开期间不受影响，写了一半的备注不会丢（forge 的弹窗架子曾在这时重建懒加载登记的弹窗，需求池第 23 条，已在本批修掉）。
- 在「处理一次访客咨询」路径的第 1 步：页面 `#top` 放路径步骤条（`@/components/business/path`），标出这一步并给下一步的入口。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 444 | 60.9% | `config.tsx`、`modals/close/config.tsx`、`modals/transfer/config.tsx`、`page.route.ts`、`spaces/conversation/config.tsx`、`spaces/visitor/config.tsx` |
| 页面文件 | 86 | 11.8% | `Index.vue`、`modals/close/CloseModal.vue`、`modals/transfer/TransferModal.vue`、`spaces/visitor/DeskVisitorPanel.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 199 | 27.3% | `spaces/conversation/DeskConversation.vue`（114）、`spaces/visitor/DeskVisitor.vue`（85） |
| 合计 | 729 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `spaces/conversation/DeskConversation.vue`：手写 114 行；判据：原生元素、插值、样式。做什么：消息展示与输入（受控消息列表 + 输入框）（forge-kit）；会话区排版：消息区定高到可用高、快捷回复与输入区钉在底边、只读身份隐藏输入区，未登录时在输入区的位置提示登录后回复（手写）
- `spaces/visitor/DeskVisitor.vue`：手写 85 行；判据：原生元素、插值、v-for、样式。做什么：访客资料与历史工单展示（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 会话队列：排队中与进行中、状态标签、等待时长、自动刷新 | forge 配置与插槽 | `config.tsx` |
| 转接、结束备注（页面私有弹窗） | forge 配置与插槽 | `config.tsx`、`Index.vue`、`modals/transfer/config.tsx`、`modals/transfer/TransferModal.vue`、`modals/close/config.tsx`、`modals/close/CloseModal.vue` |
| 会话区取数与自动刷新，工具条转接 / 结束按身份显示 | forge 配置与插槽 | `spaces/conversation/config.tsx` |
| 消息展示与输入（受控消息列表 + 输入框） | forge-kit | `spaces/conversation/DeskConversation.vue`、`spaces/conversation/config.tsx` |
| 会话区排版：消息区定高到可用高、快捷回复与输入区钉在底边、只读身份隐藏输入区，未登录时在输入区的位置提示登录后回复 | 手写 | `spaces/conversation/DeskConversation.vue` |
| 页面右栏放访客信息（按当前会话取资料） | forge 配置与插槽 | `Index.vue`、`config.tsx`、`spaces/visitor/config.tsx` |
| 访客资料与历史工单展示 | 手写 | `spaces/visitor/DeskVisitor.vue` |
| 访客信息放哪：带右栏的风格放进应用右栏，其余风格放在页面右栏；没有当前会话时给空状态 | forge 配置与插槽 | `spaces/visitor/DeskVisitorPanel.vue`、`Index.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（`mode` 分栏、`rightWidth` 给右栏）
├─ `#top`：`PathSteps`（路径步骤条）
├─ 列表：`listLayoutProps`（`serviceSessionList`；搜索 `searchList`：状态；`columns`：访客与渠道、状态 `ElTag`、等待时长；`isAutoRefresh` 自动刷新）
├─ 当前项：v-model:activeData → `activeSession`（右栏按它取访客）
├─ 详情：`#detail`（作用域 `id`、`record`、`refreshList`）
│  └─ 空间 `DeskConversation`（spaces/conversation）：`ViewLayout`（`serviceMessages`；`refreshToken` 换会话、发送、转接后重拉；默认开自动刷新）
│     ├─ 工具条：`leftExtraButtons` 转接 → `openTransfer`、结束会话 → `openClose`（`show` 按 `serviceReply` 过滤）
│     ├─ 默认槽：`AiConfigProvider` → `AiMessageList`（定高到 `viewportHeight`）
│     └─ `#bottom`：v-permission 包住快捷回复 `ActionBtnGroup`（`quickReplies`）与 `AiSender` → `serviceSend`
├─ 右栏：`#right`
│  └─ 空间 `DeskVisitor`（spaces/visitor）：`ViewLayout`（`serviceVisitorDetail`）+ `ElDescriptions` 访客资料、历史工单列表
└─ 页面私有弹窗：`modals`（遥控器 v-model:modalRemote）
   ├─ `TransferModal`：`ModalForm`（转给、备注）→ `serviceTransfer`
   └─ `CloseModal`：`ModalForm`（结束备注）→ `serviceClose`
```
