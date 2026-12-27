# 页面指南：用 forge 写一个页面

> 随 `@done-coding/forge` 发布（`node_modules/@done-coding/forge/docs/page-guide.md`）。写页面、改页面、加弹窗之前先读本文，能直接照抄的完整列表页见 [整页范例](./recipes.md)，按钮与颜色的规矩见 [写法约定](./conventions.md)，应用外壳见 [应用搭建](./app-setup.md)。组件的完整 API 以各组件文档为准，本文只讲「页面怎么组织」。

一个页面 = **一份配置** + **一个薄页面文件**：

- 配置文件（`config.tsx`）导出一个组合函数，返回页面级组件要的全部属性；
- 页面文件（`Index.vue`）只选一个页面级组件、整体 `v-bind` 配置、在插槽里放定制内容。

## 1. 选页面级组件

按顺序判断，命中即停：

1. **列表页、列表加详情一体页** → `AppPageListDetailLayout`。不配详情就是单栏列表；一页要多个列表时，在 `AppPage` 里用 `TabsMain` 放多个 `embedded` 实例。
2. **其余绝大多数页面**（单条详情、新建/编辑表单、设置、工作台）→ `AppPageDetail`。新建与编辑用同一个页面，按有没有 `id` 区分。
3. **以上都装不下的主要页面容器**（对话、画布、编辑器、自由排版的首页）→ `AppPage`。

`ListLayout`、`ViewLayout`、`TabsMain`、`FormMain` 是页面里的空间内容，不作页面根。

## 2. 空间与插槽清单

「空间」是页面级组件里一块有固定职责的区域。配置写在属性上，定制内容放进插槽。

### `AppPageListDetailLayout`

| 空间         | 配置（属性）                                                                                  | 插槽                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 列表         | `listLayoutProps`（对象，或 `(resolvedMode) => 对象`）；`listWidth`                           | `#list`（`{ listProps, resolvedMode }`）：不写则内置 `ListLayout`；写了就整体 `v-bind="listProps"` |
| 当前项       | `v-model:activeId` / `v-model:activeData`；`autoActiveFirst`；`queryKey`（深链）              | —                                                                                                  |
| 详情         | `detailApi`、`detailTitle`、`viewLayoutProps`                                                 | `#detail`、`#detailBottom`（当前这一条的固定操作条）                                               |
| 空态         | —                                                                                             | `#empty`（「请从列表选择一条数据」由本组件给）                                                     |
| 形态         | `mode`（`split` / `sheet` / `auto`）、`splitAt`、`sheetLayerType`、`sheetSize`、`embedded`    | —                                                                                                  |
| 页面外框     | `AppPage` 属性经 `$attrs` 穿透（`showNavBar`、`back`、各 `*Bg` 等）；`contentCentered` 默认关 | `#top`、`#bottom`、`#right`（split 档自用 `#left`）                                                |
| 页面私有弹窗 | `modals`（`RegisterEntry[]`）；遥控器 `v-model:modalRemote`（`embedded` 时无落点）            | —                                                                                                  |

- 不配 `#detail` 也不给 `detailApi` 时，页面退化为单栏列表。
- `listProps` 已合并三层：窄栏推荐（split 档）→ `listLayoutProps` → 当前项联动。在 `#list` 里只需关注自己要定制的 `ListLayout` 插槽。
- 传了 `listLayoutProps` 时，`#list` 里 `<ListLayout v-bind="listProps" />` 直接过严格模板类型检查；要让 `#custom-view-item` 等插槽的 `row` 带上行类型，给 `listLayoutProps` 加 `satisfies AppPageListDetailListLayoutProps<行类型>`。
- `listLayoutProps` 写成函数时只在档位变化时求值，函数里内联的 `api`、`columns` 不会因选中、出数而换引用。

### `AppPageDetail`

| 空间         | 配置                                                                                                                             | 插槽                                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 内容         | `detailApi` + `id`（取数）；`detailTitle`；`viewLayoutProps`（工具条按钮 `leftExtraButtons` / `rightExtraButtons`、`refine` 等） | `#detail`（`{ data, loading, fetchSeq, refresh, … }`）             |
| 固定底边     | —                                                                                                                                | `#detailBottom`（提交、审核这一条）                                |
| 缺数据       | —                                                                                                                                | `#empty`（`{ missing }`：`"id"` 表示给了 `detailApi` 却没有 `id`） |
| 页面外框     | `AppPage` 属性经 `$attrs` 穿透                                                                                                   | `#top`、`#bottom`、`#left`、`#right`                               |
| 页面私有弹窗 | `modals`；遥控器 `v-model:modalRemote`                                                                                           | —                                                                  |

- 不传 `detailApi`：不取数，直接渲染 `#detail`（`data` 为 `undefined`）。新建表单、设置、工作台走这条。
- 传了 `detailApi` 也有 `id`：取数后渲染。
- 写了 `#detailBottom`：不传 `detailApi` 也会有内置容器承接这条固定底边（新建表单的「保存」就放这里）。

### `AppPage`

| 空间         | 配置                                                                            | 插槽                                                                 |
| ------------ | ------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 主体         | `contentCentered`、`contentMaxWidth`、`fullViewport`、`gap`、`background`       | 默认插槽（内含页面级弹窗架子）                                       |
| 四向悬浮区   | `leftWidth` / `rightWidth`、`*Bg`、`*ObserveResize`                             | `#top`、`#bottom`、`#left` / `#right`（`{ listLayoutRecommended }`） |
| 页面级导航条 | `showNavBar`、`back`、`moreOptions`、`onMoreSelect`、`onMore`、`v-model:title`  | `#navTitle`、`#more`、`#tabbar`                                      |
| 页面私有弹窗 | `modals`（`RegisterEntry[]`，登记到本页弹窗架子）；遥控器 `v-model:modalRemote` | —                                                                    |

`contentCentered` 按页面类型取值，见 `AppPage` 文档的「页面布局建议」表。

## 3. 配置组合函数

### 规矩

1. **一个页面一个配置文件**：`pages/<页面>/config.tsx`（列的 `render` 常用 JSX；不含 JSX 时可用 `.ts`）。
2. **导出一个组合函数** `use<页面名>Config(handlers?)`：名字带页面名，全仓可搜、不撞名。可以用 `ref` / `computed`、可以读注入，值可以是组件引用与函数。
3. **返回值按空间组织**：

   ```ts
   return {
     props, // 页面级组件的属性：键就是空间名（页面私有弹窗是其中的 modals），页面文件里整体 v-bind
     meta, // 可选：一句话职责
   };
   ```

   `props` 用 `satisfies` 校验类型：列表详情页用 `AppPageListDetailProps`，详情页用 `AppPageDetailProps<行类型, 详情类型>`，普通页用 `AppPageProps`（都从 `@done-coding/forge` 导出）。`props` 是 `computed` / `reactive` 时，给 `computed` 的回调或变量标上同一个类型。大块配置拆成同文件内的 `build*()` 函数，或放进 `_shared/` 的共享配置列表（只共享配置列表，不互引别页的组合函数）。

4. **出界副作用经 `handlers` 注入**：配置文件不 import router、不持组件 ref；跳页、刷新、拉起全局弹窗由页面文件以 `handlers` 传入。
5. **页面文件只做三件事**：选一个页面级组件；`v-bind` 配置的 `props`；在插槽里放定制内容（或引用页面私有组件）。不写业务逻辑。

### 示例：列表加详情一体页

```tsx
// pages/article/config.tsx
import type {
  AppPageListDetailProps,
  GlobalModalOpen,
} from "@done-coding/forge";
import { articleApi } from "@/api";

export interface ArticlePageHandlers {
  openGlobal: GlobalModalOpen;
}

export const useArticlePageConfig = (handlers: ArticlePageHandlers) => {
  const props = {
    mode: "auto",
    listLayoutProps: {
      api: articleApi.list,
      rowKey: "id",
      columns: [{ prop: "title", label: "标题" }],
    },
    detailApi: articleApi.detail,
  } satisfies Partial<AppPageListDetailProps>;
  return { props, meta: "文章列表与详情" };
};
```

```vue
<!-- pages/article/Index.vue -->
<template>
  <AppPageListDetailLayout v-bind="config.props">
    <template #detail="{ data }">
      <ArticleView :article="data" />
    </template>
  </AppPageListDetailLayout>
</template>
<script setup lang="ts">
import {
  AppPageListDetailLayout,
  useGlobalModalOpen,
} from "@done-coding/forge";
import { useArticlePageConfig } from "./config";

const config = useArticlePageConfig({ openGlobal: useGlobalModalOpen() });
</script>
```

### 表单项

表单、搜索区、弹窗表单的每一项用 `swiftFormItemConfig` 写。表单与弹窗表单的列表标注表单类型：

```ts
import { ElInput } from "element-plus";
import { FormSelect, swiftFormItemConfig } from "@done-coding/forge";
import type { FormItemConfigList } from "@done-coding/forge";

const list: FormItemConfigList<ArticleForm, {}> = [
  swiftFormItemConfig({
    key: "title",
    label: "标题",
    render: ElInput,
    required: true,
  }),
  swiftFormItemConfig({
    key: "status",
    label: "状态",
    render: FormSelect,
    props: { options },
  }),
];
```

- **搜索区的列表不带泛型**：列表详情页的 `listLayoutProps.list`（以及 `ListLayout` 的 `list`）标 `FormItemConfigList`。页面级属性按宽类型校验，带了表单类型的列表放不进去，类型检查报 `hide` 等回调的参数不兼容；运行时无影响。
- **按组件推断输入框还是下拉**：`render` 是 `ElInput` 这类输入组件时，占位与必填提示写「请输入…」；是 `ElSelect` / `FormSelect` 时写「请选择…」，在搜索区里选了即查。推断依据是应用启动时调一次 `setFormComponentType()` 登记的组件；用了没登记的组件，写 `type: "input"` 或 `"select"`。不手写 `extra: { isInput / isSelect }`。
- **AI 填充用的数据类型 `type`**（如 `"array"`）与快捷函数的控件类型 `type` 同名不同义，快捷函数不收：写成 `{ ...swiftFormItemConfig({ … }), type: "array" }`。
- **`render` 直接给组件**。不给 `render` 时这一项走 `FormMain` 的同名插槽，不渲染输入控件。
- **必填写 `required: true`**：生成一条必填规则（提示语按标签生成，失焦校验），并显示必填星号。只在 `rules` 的 `validator` 里判空，校验有、星号没有。
- **改必填的提示语或触发时机**：在 `required: true` 之外再写 `rules`，它覆盖生成的那条；`rules` 里保留 `required: true`，星号靠它。
- **动态必填**写 `required: isEdit ? undefined : true`；`required` 的类型是 `true`，写成 `boolean` 类型检查报错。
- **新建 / 编辑字段不同**：先写一份标注了类型的完整列表，再 `.filter()` 去掉不要的项。在数组字面量里写条件展开 `...(isEdit ? [] : [...])`，或直接对字面量调 `.filter()`，列表的类型标注传不进去，key 写对也会报类型错误。

## 4. 子模块的配置

页面级配置只管页面级组件自己的空间。插槽里的内容本身又是一个带配置的空间时（页签里的列表、详情里的表单、页面私有弹窗），它自带配置，不塞进页面配置：

1. **一个子模块一个目录**：`pages/<页面>/spaces/<子模块>/`，里面一个薄组件文件加一个 `config.tsx`，导出 `use<页面名><子模块名>Config(handlers?)`。页面私有弹窗同理放 `pages/<页面>/modals/<弹窗>/`。
2. **父页面在插槽里引用子组件**，用属性把输入传下去（当前项 `id`、`fetchSeq`、通道变量），用事件或 handlers 收输出（条数、保存完成）。子模块的配置不 import 父页面的配置，父页面也不改子模块的配置。
3. **可以一层层往下套**：子模块里再有子模块，就在它的目录里再开 `spaces/`。目录树就是结构树。
4. **什么时候不拆**：只有几列、一个按钮这类一次性的小块，留在父配置里；纯展示、不带配置的组件放 `components/`。

### 视口高度通道

父容器（`TabsMain`、`ViewLayout`）与子组件（`TableMain`、`ListLayout` 等）要定向配对视口可用高时，用通道变量：在父子都看得见的地方创建一次，父子绑同一个变量。

```ts
import { createViewportChannel } from "@done-coding/forge";
const listChannel = createViewportChannel("list");
// 父：:channel="listChannel"；子：:parent-channel="listChannel"
```

字符串不再接受；同名的两次 `createViewportChannel` 是两条不同的通道。

## 5. 全局弹窗

### 页面私有还是登记全局

满足任一条就登记全局，否则页面私有（配置的 `props.modals` 交给页面容器，或模板里声明式的 `ModalForm` / `ModalDetail`）：

1. 两个及以上页面要拉起它（第二个页面要用时再提升，不预先登记）；
2. 必须比页面活得久（登录、会话过期、全局通知）；
3. 由应用外壳或非页面代码拉起（请求拦截器、全局快捷键）。

### 登记

- `src/modals/index.ts` 一处导出全局弹窗配置数组，交给 `AppLayout` 的 `global-modal-config`（每项 `shelf: "app"`）。
- 每个全局弹窗一个目录 `src/modals/<key>/`（组件加它自己的配置）。
- `src/modals/types.d.ts` 增广 `ModalShelfMap`，写 key 与 payload 类型：

  ```ts
  declare module "@done-coding/forge" {
    interface ModalShelfMap {
      globalLogin: { redirect?: string };
    }
  }
  ```

### 引用

- `AppLayout` 自己 provide 遥控器；页面文件用 `useGlobalModalOpen()` 取受检的拉起函数，作为 handler 交给配置：`openGlobal: useGlobalModalOpen()`。名字只能是 `ModalShelfMap` 里的、payload 按名字校验，写错类型检查即报；不在 `AppLayout` 内或名字未登记时开发期告警。配置里 handler 的类型写 `GlobalModalOpen`（或收窄到用到的名字）。
- 要关闭、更新已打开的全局弹窗时，用 `useGlobalModalRemote()` 取遥控器（`Ref<GlobalModalRemote>`，脱离 `AppLayout` 时为 `undefined`），`remote.value.<key>.close()` / `update(payload)`。
- 配置文件不 import 全局弹窗组件、不持遥控器。不另造注入键、不在应用根手写 provide。

## 6. 自检

- 页面根是三个页面级组件之一，且按第 1 节顺序选出。
- 页面文件里没有业务逻辑：数据、列、按钮都在配置里；跳页、拉弹窗经 handlers。
- 配置函数名带页面名；返回的 `props` 用 `satisfies` 校验过。
- 表单项用 `swiftFormItemConfig`，必填写 `required`，没有手写的 `extra: { isInput / isSelect }`。
- 插槽里放的带配置内容，已拆到 `spaces/<子模块>/`。
- 通道、注入键都用变量，没有两处各写一遍的字符串。
- 全局弹窗在 `src/modals/` 登记、经 `useGlobalModalOpen()` 拉起；页面私有弹窗用 `definePageModal` 声明、`usePageModalRemote<本页名字表>()` 拉起，不增广 `ModalShelfMap`。
- 按钮、颜色、主题状态按 [写法约定](./conventions.md) 的自检过一遍；开发环境浏览器里 `window.__FORGE__.page()` 的 `nodes` 根是你选的页面级组件，插槽与属性和配置一致。

### 页面私有弹窗

只有本页用的弹窗不登记全局，也不在页面文件里手写 `ModalPorter`：每条弹窗在自己目录的配置里用 `definePageModal<Payload>()` 声明，本页清单 `as const` 放进配置的 `props.modals`，三个页面容器都收这个属性，把它们登记到自己的页面级弹窗架子；页面文件用 `usePageModalRemote<本页名字表>()` 拿到遥控器与受检的 `open`，遥控器绑 `v-model:modalRemote`，`open` 包成 handler 交给配置：

```ts
// pages/members/modals/invite/config.tsx
export const membersInviteModalEntry = definePageModal<MembersInvitePayload>()({
  key: "membersInvite",
  component: () => import("./InviteModal.vue"),
});
// pages/members/config.tsx
export const membersPageModals = [membersInviteModalEntry] as const;
export type MembersPageModals = PageModalMap<typeof membersPageModals>;
// …props 里：modals: membersPageModals
```

```vue
<!-- pages/members/Index.vue：不写插槽 -->
<template>
  <AppPageListDetailLayout
    v-bind="config.props"
    v-model:modal-remote="modalRemote"
  />
</template>

<script lang="ts" setup>
const { remote: modalRemote, open: openModal } =
  usePageModalRemote<MembersPageModals>();
const config = useMembersPageConfig({
  openInvite: (payload) => openModal("membersInvite", payload),
});
</script>
```

名字不在本页表里、payload 不对，类型检查即报；忘了绑 `v-model:modalRemote`（遥控器为空）或名字未登记，开发期各告警一条。页面私有弹窗的名字只需本页唯一，**不增广** `ModalShelfMap`（那张表是全应用唯一的名字表，页面名字进去会互相冲突，也会让每页的遥控器接受别页的名字）。`AppPageListDetailLayout` 把架子放在形态件旁边，视口跨过分栏阈值换形态时，打开着的弹窗不关。

子模块（`spaces/<子模块>/`）要拉起页面私有弹窗时，在子模块配置里定义自己的窄 handlers 接口（只含它要的那几个、payload 由子模块自己定），页面文件实现后经属性传进子组件；不把页面配置的整包 handlers 往下转交。

条目里的 `shelf` 不起作用，恒落在本页架子；`embedded` 嵌入态没有自己的 `AppPage`，`modals` 登记到宿主页面的容器上。
