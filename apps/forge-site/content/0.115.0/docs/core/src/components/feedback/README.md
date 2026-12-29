# feedback 组件目录

> 安装包：`@done-coding/forge`

| 组件        | 文档组 | 源码 / 既有 API 文档                                                                      |
| ----------- | ------ | ----------------------------------------------------------------------------------------- |
| ModalPorter | 反馈   | 源码 · [API](./modal-porter/docs/README-ModalPorter.md) |
| ModalShelf  | 反馈   | 源码 · [API](./modal-shelf/docs/README-ModalShelf.md)     |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶作为包间实现契约由新包 exports 声明，应用根只转出白名单。

## 事件

ModalShelf 按真实状态发 modal-open/update/close，ModalPorter 委托，覆盖全局 remote。
