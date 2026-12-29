# site-platform 快照

## 技术快照

`assemble.mjs` 按配置拼装，并生成覆盖全站的 `sitemap.xml` 和 `robots.txt`（站根 `https://done-coding.github.io/`）。`check-site.mjs` 检查首页、根绝对和相对链接、source map；每个可收录页面的 title、description、指向自身的 canonical、Open Graph 和 sitemap 收录；图片 alt、标题跳级、`<html lang>`；单页与脚本样式的体积预算（`site.config.json` 的 `budgets`：页面 256 KB、脚本样式 1024 KB；VitePress 本地搜索索引 `@localSearchIndex*.js` 只在打开搜索时按需加载，单列 2048 KB，检查输出列出每个搜索索引的实际大小与预算）。演示目录是产品仓的独立应用，只查链接与 source map。页面枚举和地址规则在 `site-pages.mjs`，拼装与检查共用。`test-site.mjs` 对每项检查有正反例，已并入 `pnpm verify`；`pages.yml` 在推送 master 或手动触发时发布到 GitHub Pages，分构建与部署两个作业：构建作业跑 `pnpm verify` 并上传 `dist`，部署作业在其后发布。

产品站共用基础在 `packages/site-kit`：VitePress 1.6（MIT）配置工厂、主题、统计读取、内容产物校验和测试夹具，选择依据见其 README。配置工厂给每页生成 canonical 与 Open Graph；内容产物按保留规则发布（正式版每个 `x.y` 系列留最新一版，共 5 个系列，含当前版本；超出的目录用 `pnpm content:prune` 删除，`pnpm verify` 在有多余目录时失败），`current.json` 的版本在站点原路径，其余保留的在 `v/<版本>/`，多版本时导航出现版本切换；内容产物按纯 Markdown 渲染（`markdown.html: false`，正文与行内代码中的 `{{ }}` 转义为实体）；文档里指向同版本 `demo/` 的相对链接改写为演示站内地址并加 `target="_self"`，绕开 VitePress 路由与死链检查（历史版本的演示未发布时改指该版本首页，没有演示的版本照常报死链）；有内容时启用 VitePress 自带的本地搜索（minisearch，随 VitePress 安装，未新增依赖），只索引当前版本；打开 VitePress 的 `metaChunk`（experimental，1.6.4 验证），页面哈希表与站点数据拆到共用可缓存的 `assets/chunks/metadata.<hash>.js`，不内联进每页（forge 约 185 KB、cli 约 6 KB，计入脚本样式预算），风险与收回方式见 site-kit README。夹具含当前与历史两个版本，标题与正文带尖括号、标签和插值的文档，以及指向同版本演示的文档链接。正式站断言按是否已有内容产物分两种。`analytics.websiteId` 为本站独立的 Umami 站点（done-coding.github.io）ID `7d70d9de-be1f-4f5d-a46b-ff8c1bfde39b`，与 showcase 分开统计；门户与文档页加载 Umami Cloud 统计脚本，产品演示页不加载；脚本通过 `data-domains` 限定只在 `site.config.json` 的 `origin` 所指定的线上域名 `done-coding.github.io` 上报，通过 `data-exclude-search="true"` 排除页面路径中的查询参数；null / 有值两种构建均有测试。

依赖已安装，`pnpm-workspace.yaml` 只批准 esbuild 的构建脚本。`pnpm lint` 覆盖 apps、scripts、packages，忽略 dist、VitePress 缓存和产品内容产物。

## 业务快照

不持有业务内容。

## UX 快照

共用主题在默认主题底部加页脚，链接门户首页和隐私说明。`defineProductSite` 可选 `packages: [{ name, doc? }]`，校验包名合法且不重复、关联文档存在；包清单经 themeConfig 传给主题组件，在当前版本首页 hero 下方显示「npm 包」列表，在关联文档页正文前显示 shields.io 的 npm 最新版本徽章，点击打开 npm 包页面；历史版本不显示，未登记时不显示。列表与条目均可换行，图片限制最大宽度。测试覆盖配置校验、当前与历史页面、无配置和正式站数量及 cli 包页。

`defineProductSite` 可选 `assistantUrl`，配置后当前版本的首页和文档页右下角显示助手按钮，历史版本不显示。
点开才用 iframe 加载助手站的 `embed` 页；可在页面内放大铺满，手机宽度下展开即全屏，收起和放大都不重载。
10 秒没收到助手的就绪消息时，显示失败说明和新标签页链接。消息约定见 `packages/site-kit/README.md`「助手面板」。
