# form 组件目录

> 文档定位：索引 · 本批整体迁至 packages/forge-form/src/components；实际实现只保留一份。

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

## 新增组件指引

**新增组件必须补埋点**：按统一要求（根 docs/component-development.md 规则27）更新矩阵、事件文档和 reference，运行 `pnpm core:instrumentation`；无事件写明原因。校验归 FormMain，提交归 FormSubmitPanel，搜索归 FormSearch，列表增删归 FormItemNestFormList；字段转发不重复报。

## B 包迁移

`@done-coding/forge-form` 提供本族根入口与职责桶子路径，组件行为/API不变。应用聚合 `@done-coding/forge` 保留原名字、别名及类型；本族只依赖 forge-core 的公共桶，21共享键由底座单一定义。组件、专属 hook、类型、样式、测试与API文档一起迁移；panel已迁forge-compose且仍保留。CSS通过本包style.css显式消费。

## 无障碍语义（td1v4s）

影分身漏斗按既有 label 命名；媒体卡片删除按钮使用已有 file.name；上传卡片触发区保持原图标 DOM。SelectModule 可通过既有 aria-label attr 覆盖默认模块选择名称。

## 无障碍 API（td1v4s）

内部 FormUploadCard：file（UploadFile）、remove（回调）不变；仅为删除按钮补 file.name 名称，原有 type/样式/事件保持。内部 FormUploadTrigger：text（缺省跟随语言包，中文为「点击上传」）、card 不变；card 模式保持原加号图标；无名触发区按限定上游规则记录，不新增隐藏文字。

## 回车与失焦提交

`extra.enterSubmit` 与默认开启的 `extra.blurSubmit` 可共存。回车提交后由该次回车触发的失焦只跳过一次，之后重新聚焦再失焦仍提交。`enterSubmit` 仅允许写入 extra；FormItemConfig 顶层定点禁止此键，其余扩展键兼容保持。
