# pro/compose 组件目录

> 安装包：`@done-coding/forge`

layout 收外壳/页面布局，compose 收跨组组合。

| 组件        | 文档组 | 源码 / 既有 API 文档                                                                      |
| ----------- | ------ | ----------------------------------------------------------------------------------------- |
| ListLayout  | 布局   | 源码 · [API](./list-layout/docs/README-ListLayout.md)     |
| ModalDetail | 反馈   | 源码 · [API](./modal-detail/docs/README-ModalDetail.md) |
| ModalForm   | 反馈   | 源码 · [API](./modal-form/docs/README-ModalForm.md)         |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶按package.json exports提供包间组合，不等于扩增应用公开白名单。

## 请求失败反馈

ListLayout 列表失败委托 TableMain/DataGridView 清空旧结果与总数并显示错误，不重复弹消息；同步抛错、异步拒绝与成功恢复同样处理。
