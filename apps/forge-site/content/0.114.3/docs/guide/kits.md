# kit 与插件选型：聚合包之外的包什么时候装、怎么接

> 随 `@done-coding/forge` 发布（`node_modules/@done-coding/forge/docs/kits.md`）。要做对话、流程编排、智能体界面、多套主题、新手引导或事件观察时先读本文。本文只讲选哪个和共同的规矩，接法写在各包自己的 README 里。

`@done-coding/forge` 只聚合 core、form、data、nav、feedback、compose 六个包。下面这些包独立安装，不进聚合：

| 要做的事                      | 装哪个                             | 入口                                          |
| ----------------------------- | ---------------------------------- | --------------------------------------------- |
| AI 对话、智能体对话页         | `@done-coding/forge-kit-agent`     | `AiDialogue`，或 `AiMessageList` + `AiSender` |
| 流程编排画布、只读运行轨迹    | `@done-coding/forge-kit-flow`      | `FlowBox`                                     |
| 渲染智能体发来的 A2UI 界面    | `@done-coding/forge-kit-a2ui`      | 见该包 README                                 |
| 多套主题风格（柔光、水墨等）  | `@done-coding/forge-plugin-theme`  | `bridge.use(themePlugin, { themes })`         |
| 新手引导、功能导览            | `@done-coding/forge-plugin-tour`   | `bridge.use(createTourPlugin())`              |
| 本地查看 forge 事件（调试用） | `@done-coding/forge-plugin-report` | `<EventInspector />`                          |

共同的规矩：

- 与 `@done-coding/forge` **同版安装**（家族固定同版，混装开发期会报错）。
- JS 与 CSS 分开：用到哪个包就引入它的 `style.css`，顺序在 forge 之后（`@done-coding/forge/style.css` 不含它们的样式）。
- 切英文时把它们各自的 `<包名>/locale/en` 也并进交给 `ElConfigProvider` 的语言对象，没并的仍显示中文。
- 样式同样只用 `--dc-core-*` / `--el-*`，见 [写法约定](./conventions.md)。

## 选好之后

先读该包的 README（`node_modules/@done-coding/<包名>/README.md`），里面有接入步骤、范式和易错点：

- 对话：`AiDialogue` 与 `AiMessageList` + `AiSender` 两条路径按数据归谁来选，见 `forge-kit-agent` 的 README。
- 主题：只切亮暗不用装插件，`AppLayout` 顶栏的 `AppTheme` 自带；要更多风格才装 `forge-plugin-theme`。
- 事件观察只用于本地调试，不是分析系统；要接自己的采集平台用聚合包的 `useBehaviorPort`。
