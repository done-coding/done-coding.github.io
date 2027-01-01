# core 组件目录

> 安装包：`@done-coding/forge`

| 组件                | 文档组 | 源码 / 既有 API 文档                                                                                                                          |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| AppCollapseToggle   | 基础   | 源码                                                                                                         |
| AppLocale           | 配置   | 源码 · [API](./config/app-locale/docs/README-AppLocale.md)                                               |
| AppTheme            | 配置   | 源码 · [API](./config/app-theme/docs/README-AppTheme.md)                                                   |
| ActionBtn           | 基础   | 源码 · [API](./basic/action-btn/docs/README-ActionBtn.md)                                                 |
| ActionBtnGroup      | 基础   | 源码 · [API](./basic/action-btn-group/docs/README-ActionBtnGroup.md)                           |
| ActionConfirm       | 反馈   | 源码 · [API](./feedback/action-confirm/docs/README-ActionConfirm.md)                           |
| BadgeMark           | 数据   | 源码 · [API](./data/badge-mark/docs/README-BadgeMark.md)                                                   |
| BooleanTag          | 数据   | 源码 · [API](./data/boolean-tag/docs/README-BooleanTag.md)                                               |
| DragFloat           | 基础   | 源码 · [API](./basic/drag-float/docs/README-DragFloat.md)                                                 |
| HeightProvider      | 基础   | 源码 · [API](./basic/height-provider/docs/README-HeightProvider.md)                             |
| ShadowClone         | 基础   | 源码 · [API](./basic/shadow-clone/docs/README-ShadowClone.md)                                         |
| WatchSize           | 基础   | 源码 · [API](./basic/watch-size/docs/README-WatchSize.md)                                                 |
| AutoRefresh         | 其他   | 源码 · [API](./other/auto-refresh/docs/README-AutoRefresh.md)                                         |
| AutoRefreshGroup    | 其他   | 源码 · [API](./other/auto-refresh-group/docs/README-AutoRefreshGroup.md)                   |
| ImagePreviewTrigger | 数据   | 源码 · [API](./data/image-preview-trigger/docs/README-ImagePreviewTrigger.md)         |
| ModalConfirm        | 反馈   | 源码 · [API](./feedback/modal-confirm/docs/README-ModalConfirm.md)                               |
| ModalImagePreview   | 数据   | 源码 · [API](./data/modal-image-preview/docs/README-ModalImagePreview.md)                 |
| ModalVideoPreview   | 反馈   | 源码 · [API](./feedback/modal-video-preview/docs/README-ModalVideoPreview.md)         |
| VideoPreviewTrigger | 反馈   | 源码 · [API](./feedback/video-preview-trigger/docs/README-VideoPreviewTrigger.md) |
| SlotLayoutFlowAside | 基础   | 源码 · [API](./basic/slot-layout-flow-aside/docs/README-SlotLayoutFlowAside.md)     |
| SlotLayoutTemplate  | 基础   | 源码 · [API](./basic/slot-layout-template/docs/README-SlotLayoutTemplate.md)           |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶子路径由 package.json exports 显式列出，应用优先使用根入口。

## 按钮行为采集

ActionBtn（裸按钮与组内按钮）统一单发点击与确认事件，可用 `trackKey` 标识业务动作。ActionBtnGroup 只传组定位；`props` 返回值带 `loading` 的项仍用 ElButton，退出采集。API 见对应组件文档。
