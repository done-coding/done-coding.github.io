# 素材库

素材的单栏网格列表（不配详情）：按名称、类型搜索，滚动到底加载下一批；图片卡点开放大，视频卡点开播放。工具栏「上传」打开本页私有弹窗，登记成功后刷新列表。

<!-- demo-measure:start（由 pnpm demo:measure --write 生成，勿手改） -->
## 构成（程序量出）

| 类别 | 有效行 | 占比 | 文件 |
| --- | ---: | ---: | --- |
| 配置 | 177 | 56.7% | `config.tsx`、`modals/upload/config.tsx`、`page.route.ts` |
| 页面文件 | 50 | 16.0% | `Index.vue`、`modals/upload/UploadModal.vue` |
| 粘合 | 0 | 0.0% | — |
| 手写 | 85 | 27.2% | `components/MaterialCard.vue`（85） |
| 合计 | 312 | 100% | |

第三方库（自身代码不计行）：无。

手写与粘合的是什么：

- `components/MaterialCard.vue`：手写 85 行；判据：原生元素、插值、样式、脚本逻辑。做什么：素材卡片单项排版（含图片、视频预览）（手写）

功能由谁承接：

| 功能 | 承接 | 实现文件 |
| --- | --- | --- |
| 网格视图与搜索 | forge 配置与插槽 | `config.tsx` |
| 上传图片与视频 | forge 配置与插槽 | `modals/upload/config.tsx`、`modals/upload/UploadModal.vue` |
| 卡片插槽接线 | forge 配置与插槽 | `Index.vue` |
| 素材卡片单项排版（含图片、视频预览） | 手写 | `components/MaterialCard.vue` |

口径与全站汇总见演示应用的 `docs/MEASURE.md`。
<!-- demo-measure:end -->

## 结构树

```text
`AppPageListDetailLayout`（不配详情 = 单栏）
├─ 列表：`listLayoutProps`
│  ├─ 搜索：`list`（名称关键字、类型）
│  ├─ 网格：`viewMode` = grid、`gridColumns`、`gridProps`、`columns`
│  └─ 工具栏：`toolbar`（上传 → `openUpload`）
└─ `#list` → `ListLayout`（`v-bind` 整份 `listProps`）
   ├─ `#custom-view-item` → `MaterialCard`（`ImagePreviewTrigger` / `VideoPreviewTrigger`）
   └─ 私有弹窗 `UploadModal`（`modals/upload/`）：`ModalForm`（名称、类型、文件 `FormUploadImage` / `FormUploadVideo`）→ `materialCreate`
```

- 上传弹窗自带配置 `useMaterialsUploadConfig`；每次打开换 key 重建，表单回到空白。
- 文件不发网络请求：用浏览器本地地址（`URL.createObjectURL`）当作上传结果，登记时带上文件大小。
