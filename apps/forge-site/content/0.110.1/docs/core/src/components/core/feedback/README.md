# core/feedback 组件目录

> 文档定位：索引 · L1 实现已归 forge-core；按文档组收纳。

| 组件                | 文档组 | 源码 / 既有 API 文档                                                                                                        |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| ActionConfirm       | 反馈   | 源码 · [API](./action-confirm/docs/README-ActionConfirm.md)                           |
| ModalConfirm        | 反馈   | 源码 · [API](./modal-confirm/docs/README-ModalConfirm.md)                               |
| ModalVideoPreview   | 反馈   | 源码 · [API](./modal-video-preview/docs/README-ModalVideoPreview.md)         |
| VideoPreviewTrigger | 反馈   | 源码 · [API](./video-preview-trigger/docs/README-VideoPreviewTrigger.md) |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶子路径由 package.json exports 显式列出。

## 无障碍语义（td1v4s 收窄版 B）

VideoPreviewTrigger 仅为原有首帧/占位按钮补名称和封面 alt 缺省值；键盘、preview 开关及 DOM 保持 HEAD 行为。

## 弹窗遥控器取用（`preview-keys/keys.ts`，0.105.0 起）

| 名字                          | 用在哪                | 作用                                                                                                                               |
| ----------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `useGlobalModalRemote()`      | 任意 `AppLayout` 后代 | 取全局弹窗遥控器 `Ref<GlobalModalRemote>`（按 `ModalShelfMap` 收窄），关闭 / 更新已打开的全局弹窗                                  |
| `useGlobalModalOpen()`        | 页面文件              | 取全局弹窗的受检拉起函数（`GlobalModalOpen`），作为 handler 交给配置；取不到遥控器时开发期告警                                     |
| `usePageModalRemote<M>()`     | 页面文件              | 页面私有弹窗的 `{ remote, open }`：`remote` 绑页面容器 `v-model:modalRemote`，`open` 按本页名字表 `M` 受检；遥控器为空时开发期告警 |
| `definePageModal<P>()(entry)` | 页面私有弹窗的配置    | 声明一条有类型的登记项（`PageModalEntry<K, P>`），本页清单 `as const` 经 `PageModalMap` 得名字表                                   |

类型（`types/modal-shelf.ts`）：`ModalControl<P>`、`ModalRemote<M>`（句柄 + `modalKey` + 受检 `open`）、`ModalOpen<M>`、`GlobalModalRemote`、`GlobalModalOpen`、`PageModalEntry`、`PageModalMap`、`PageModalRemote`。页面私有弹窗不增广 `ModalShelfMap`；用法与不做注入式页面遥控器的决定见页面指南「页面私有弹窗」。
