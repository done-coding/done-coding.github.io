# form 组件目录

> 安装包：`@done-coding/forge`
>
> 文中的 `bridge`（示例里也叫 `appCoreBridge`）是应用用 `createCoreBridge` 创建的实例，不是包的导出，见[应用搭建](../../../../guide/app-setup.md)。

| 组件                    | 文档组 | 源码 / 既有 API 文档                                                                                                                          |
| ----------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| FormActiveFilter        | 表单   | 源码 · [API](./form-active-filter/docs/README-FormActiveFilter.md)                               |
| FormDivider             | 表单   | 源码                                                                                                                     |
| FormGroupTitle          | 表单   | 源码                                                                                                                  |
| FormInput               | 表单   | 源码 · [API](./form-input/docs/README-FormInput.md)                                                             |
| FormInputShadowClone    | 表单   | 源码                                                                                    |
| FormItem                | 表单   | 源码                                                                                                                        |
| FormItemNestForm        | 表单   | 源码 · [API](./form-item-nest-form/docs/README-FormItemNestForm.md)                             |
| FormItemNestFormList    | 表单   | 源码 · [API](./form-item-nest-form-list/docs/README-FormItemNestFormList.md)           |
| FormMain                | 表单   | 源码 · [API](./form-main/docs/README-FormMain.md)                                                                 |
| FormRadioGroup          | 表单   | 源码                                                                                                                  |
| FormSearch              | 表单   | 源码 · [API](./form-search/docs/README-FormSearch.md)                                                         |
| FormSelect              | 表单   | 源码 · [API](./form-select/docs/README-FormSelect.md)                                                         |
| FormSelectShadowClone   | 表单   | 源码                                                                                  |
| FormShadowCloneDispatch | 表单   | 源码 · [API](./form-shadow-clone-dispatch/docs/README-FormShadowCloneDispatch.md) |
| FormSortSwitch          | 表单   | 源码                                                                                                 |
| FormSortSwitchGroup     | 表单   | 源码 · [API](./form-sort-switch-group/docs/README-FormSortSwitchGroup.md)                 |
| FormSubmitBtn           | 表单   | 源码 · [API](./form-submit-btn/docs/README-FormSubmitBtn.md)                                           |
| FormSubmitPanel         | 表单   | 源码 · [API](./form-submit-panel/docs/README-FormSubmitPanel.md)                                   |
| FormTree                | 表单   | 源码                                                                                                                        |
| FormUpload              | 表单   | 源码 · [API](./form-upload/docs/README-FormUpload.md)                                                         |
| FormUploadAudio         | 表单   | 源码 · [API](./form-upload-audio/docs/README-FormUploadAudio.md)                                   |
| FormUploadCard          | 表单   | 源码                                                                                                                  |
| FormUploadFileInfo      | 表单   | 源码                                                                                                              |
| FormUploadImage         | 表单   | 源码 · [API](./form-upload-image/docs/README-FormUploadImage.md)                                   |
| FormUploadTrigger       | 表单   | 源码                                                                                                               |
| FormUploadVideo         | 表单   | 源码 · [API](./form-upload-video/docs/README-FormUploadVideo.md)                                   |
| FormVerifyCode          | 表单   | 源码                                                                                                                  |
| FormVerifyImage         | 表单   | 源码                                                                                                                 |
| SelectModule            | 表单   | 源码 · [API](./select-module/docs/README-SelectModule.md)                                                 |

组件专属 hook/测试/类型与组件收纳；组内单文件组件直接留在组目录。职责桶作为包间实现契约由新包 exports 声明，应用根只转出白名单。

## 表单事件

FormMain 报告本实例校验结果，FormSubmitPanel 报告提交/重置/取消意图，FormSearch 报告查询/重置/折叠，FormItemNestFormList 报告实际增删。事件与惰性载荷复用 [bridge 契约](../../bridge/docs/README.md)，各组件文档列明范围与去重边界；FormSubmitBtn 仅委托面板的 onSubmitStart，不独立重复报告。

## 无障碍语义

影分身漏斗按既有 label 命名；媒体卡片删除按钮使用已有 file.name；上传卡片触发区保持原图标 DOM。SelectModule 可通过既有 aria-label attr 覆盖默认模块选择名称。

## 无障碍 API

内部 FormUploadCard：file（UploadFile）、remove（回调）不变；仅为删除按钮补 file.name 名称，原有 type/样式/事件保持。内部 FormUploadTrigger：text（缺省跟随语言包，中文为「点击上传」）、card 不变；card 模式保持原加号图标；无名触发区按限定上游规则记录，不新增隐藏文字。

## 回车与失焦提交

`extra.enterSubmit` 与默认开启的 `extra.blurSubmit` 可共存。回车提交后由该次回车触发的失焦只跳过一次，之后重新聚焦再失焦仍提交。`enterSubmit` 仅允许写入 extra；FormItemConfig 顶层定点禁止此键，其余扩展键兼容保持。
