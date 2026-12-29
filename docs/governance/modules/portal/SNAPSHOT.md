# portal 快照

## 技术快照

静态页面，`scripts/build-static.mjs` 从 `public/` 复制到 `dist/`，按 `analytics.websiteId` 注入统计脚本、选择隐私说明内容块，并给每页注入 canonical 与 Open Graph（取页面的 title 和 description，缺少即构建失败；`noindex` 的 404 页不加）。`render-compatibility.mjs` 在构建时读取 `docs/governance/audits/acceptance/` 下日期最新的 `results.json`，填进兼容性矩阵页；只读结果，不运行验收。

## 业务快照

一句话介绍 done-coding，入口有 forge、cli、request、done-coding 助手四个，前三个的文案只取 npm 已发布包的描述：forge、cli 指向本站产品站；request 没有产品站，链到 GitHub 仓 `done-coding/done-coding-request`（npm 没有系列页，该仓 README 列全 request-base、request-axios、request-ofetch、request-uni 四个包），文案由四个包的描述合成；助手链到独立网站 `https://assistant.donextive.online/`，目前只收录 forge 文档。兼容性矩阵页按产品（create-done-coding 的模板、forge 消费者、cli 子命令）列出被测版本、通过数和每个用例的通过或失败与未通过的步骤，并写明验收日期与环境；没有结果时显示「暂无验收结果」。门户已启用 Umami Cloud 统计，隐私说明输出启用版，写明 Umami 记录的内容、IP 处理方式，以及脚本只加载在门户和文档页、产品演示页不加载；脚本只在 `done-coding.github.io` 线上域名上报，记录页面路径时不含查询参数。隐私说明在统计开关内容块之外披露 forge 与 cli 的 npm 徽章图片由浏览器从 img.shields.io 加载，服务会收到 IP 和浏览器信息，徽章请求不带来源页（`referrerpolicy="no-referrer"`），两种统计开关都显示。门户入口的点击记为 `portal-to-forge`、`portal-to-cli`、`portal-to-request`、`portal-to-assistant` 事件，隐私说明写明记录这四类点击。隐私说明另有一节写助手把提问发给谁、记录在哪，两种统计开关都显示，并写明 forge 文档站的助手按钮点开之前不连接助手的服务器；助手改了模型供应商、调用记录或日志时要同步改这一节。

## UX 快照

首页、404、隐私说明、兼容性矩阵共用 `portal.css`，支持深浅色，手机宽度单列显示，矩阵表格窄屏时横向滚动。首页页脚链接兼容性矩阵和隐私说明。
