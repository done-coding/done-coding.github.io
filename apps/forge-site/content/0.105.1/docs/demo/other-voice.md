# 语音客服示意

「其他形态」组的第二页（`/other/voice`）：语音客服坐席看到的通话界面示意——通话状态条（状态、时长、来电人，开始 / 暂停 / 重放 / 挂断）、通话波形、识别出的意图标签与实时转写字幕。实时部分为模拟：没有接麦克风，也没有语音识别，波形、转写与意图由预置脚本按时间回放，照实写在页面登记的 `mock` 里（顶栏「模拟数据」点开可见）。通话脚本（时间轴上的转写片段：说话人、文字、起止时间、意图与置信度）来自浏览器里的模拟后端（MSW），没有真实通话。

- 页面级组件选 `AppPage`：通话界面既不是列表也不是单条详情。状态条是 forge 的 `ViewLayout` 只作容器：标题位放状态与时长，`rightExtraButtons` 放开始 / 暂停 / 重放 / 挂断（`ActionBtn`，挂断带确认）。
- 播放进度由配置里的计时器推进（每 100 毫秒一步），计时器随页面激活态绑解（`useActivated`），只在通话中且页面激活时跑。
- 按进度切字幕、意图与波形是纯函数（`components/voice-frame.ts`，带单测）；说到一半的一句按时长比例逐字出现，客户每说完一句出意图。
- 波形是手写 SVG，颜色按说话方取主题变量（客户主色、坐席成功色）；字幕列表手写（每句一行，不分页、新句滚到底，forge 的 `ListLayout` 是分页列表，不合这种逐句追加的形态）；意图用 Element Plus 的 `ElTag`。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 146 | 31.6% | `config.tsx`、`page.route.ts` |
| 页面文件 | 18 | 3.9% | `Index.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 298 | 64.5% | `components/voice-frame.ts`（83）、`components/VoiceCaptions.vue`（100）、`components/VoiceIntents.vue`（46）、`components/VoiceWave.vue`（69） |
| 合计 | 462 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/voice-frame.ts`：手写 83 行；判据：脚本逻辑。做什么：按播放进度切出字幕、意图与波形（预置脚本回放，纯函数带单测）（手写）
- `components/VoiceCaptions.vue`：手写 100 行；判据：原生元素、插值、v-for、样式、脚本逻辑。做什么：转写字幕列表：说话人、时间、文字，说到一半的一句带光标，新句滚到底（手写）
- `components/VoiceIntents.vue`：手写 46 行；判据：原生元素、插值、v-for、样式。做什么：意图标签：ElTag 带置信度，最新一条高亮（手写）
- `components/VoiceWave.vue`：手写 69 行；判据：原生元素、插值、v-for、样式、脚本逻辑。做什么：通话波形：SVG 条形，颜色按说话方取主题变量（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 语音页容器：通话状态条（状态 · 时长 · 来电人）与开始 / 暂停 / 重放 / 挂断；实时部分为模拟，说明写在页面登记里 | forge 配置与插槽 | `config.tsx`、`Index.vue`、`page.route.ts` |
| 回放计时器：通话中才推进，随页面激活态绑解 | forge 配置与插槽 | `config.tsx` |
| 按播放进度切出字幕、意图与波形（预置脚本回放，纯函数带单测） | 手写 | `components/voice-frame.ts` |
| 通话波形：SVG 条形，颜色按说话方取主题变量 | 手写 | `components/VoiceWave.vue` |
| 意图标签：ElTag 带置信度，最新一条高亮 | 手写 | `components/VoiceIntents.vue` |
| 转写字幕列表：说话人、时间、文字，说到一半的一句带光标，新句滚到底 | 手写 | `components/VoiceCaptions.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPage`（`contentCentered`、`contentMaxWidth`）
└─ 默认槽：`ViewLayout`（`callView`：`title` 状态 · 时长 · 来电人，`rightExtraButtons` = `controls`：开始、暂停、重放、挂断）
   ├─ `VoiceWave`（components，手写 SVG：`wave` 条高与说话方）
   ├─ `VoiceIntents`（components：`ElTag` × 已识别的意图，`frame`）
   └─ `VoiceCaptions`（components，手写列表：说话人、时间、文字，`frame`）
```

- 回放帧 `otherVoiceFrame(script, elapsed)` 与波形 `otherVoiceWaveBars` 在 `components/voice-frame.ts`；计时器与状态（`idle` / `playing` / `paused` / `ended`）在配置 `useOtherVoiceConfig`。
