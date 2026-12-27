# 整页范例：直接照抄再改字段

> 随 `@done-coding/forge` 发布（`node_modules/@done-coding/forge/docs/recipes.md`）。下面是一个完整可运行的列表页：搜索、分页、弹窗新增与编辑、单条删除、勾选批量删除。类型检查与浏览器操作都验证过。写列表、表单、弹窗时先照抄本文，不用先翻 `.d.ts`；本文没写到的属性再按第 3 节的办法查。

## 1. 列表页（五个文件，另加一条路由）

路由：`{ path: "/users", component: () => import("@/pages/user/Index.vue"), meta: { title: "用户列表", menu: { icon: User } } }`（`User` 来自 `@element-plus/icons-vue`），加进 `routes` 就会出现在菜单里。

### `src/api/user.ts`

```ts
import type { TableApiParams, TableApiResult } from "@done-coding/forge";

export type UserRole = "admin" | "member";
export interface User {
  id: string;
  name: string;
  role: UserRole;
  createdAt: string;
}
export type UserForm = Pick<User, "name" | "role">;

export const USER_ROLE_OPTIONS: { label: string; value: UserRole }[] = [
  { label: "管理员", value: "admin" },
  { label: "成员", value: "member" },
];

let users: User[] = Array.from({ length: 36 }, (_, i) => ({
  id: String(36 - i),
  name: `用户 ${36 - i}`,
  role: i % 5 === 0 ? "admin" : "member",
  createdAt: "2026-01-01 09:00",
}));

export const userApi = {
  /** 入参 = 搜索条件平铺 + page；返回 items 与总数。失败要抛错，不要返回空列表 */
  async list(
    params: TableApiParams<{ name?: string }>,
  ): Promise<TableApiResult<User>> {
    const { page, pageSize } = params.page; // page 从 1 开始
    const hit = users.filter((u) => u.name.includes(params.name?.trim() ?? ""));
    return {
      items: hit.slice((page - 1) * pageSize, page * pageSize),
      page: { totalRecord: hit.length },
    };
  },
  async save(form: UserForm, id?: string) {
    if (id) users = users.map((u) => (u.id === id ? { ...u, ...form } : u));
    else
      users = [
        { ...form, id: String(Date.now()), createdAt: "2026-01-02 09:00" },
        ...users,
      ];
  },
  async remove(ids: string[]) {
    users = users.filter((u) => !ids.includes(u.id));
  },
};
```

### `src/pages/user/config.ts`

```ts
import { h } from "vue";
import { ElInput } from "element-plus";
import {
  ActionBtnGroup,
  FormSelect,
  definePageModal,
  swiftFormItemConfig,
} from "@done-coding/forge";
import type {
  ActionBtnConfigItem,
  AppPageListDetailListLayoutProps,
  AppPageListDetailProps,
  FormItemConfigList,
  PageModalMap,
} from "@done-coding/forge";
import {
  USER_ROLE_OPTIONS,
  userApi,
  type User,
  type UserForm,
} from "@/api/user";

export interface UserEditPayload {
  /** 不传是新增，传了是编辑 */
  row?: User;
  onDone: () => void;
}

export const userPageModals = [
  definePageModal<UserEditPayload>()({
    key: "userEdit",
    component: () => import("./modals/edit/EditModal.vue"),
  }),
] as const;
export type UserPageModals = PageModalMap<typeof userPageModals>;

export interface UserPageHandlers {
  openEdit: (payload: UserEditPayload) => void;
}

/** 弹窗里的表单 */
export const useUserFormList = (): FormItemConfigList<UserForm, {}> => [
  swiftFormItemConfig({
    key: "name",
    label: "姓名",
    render: ElInput,
    required: true,
    props: { maxlength: 20 },
  }),
  swiftFormItemConfig({
    key: "role",
    label: "角色",
    render: FormSelect,
    required: true,
    props: { options: USER_ROLE_OPTIONS },
  }),
];

/** 搜索区：不带泛型 */
const searchList: FormItemConfigList = [
  swiftFormItemConfig({ key: "name", label: "姓名", render: ElInput }),
];

export const useUserPageConfig = (handlers: UserPageHandlers) => {
  const rowActions: ActionBtnConfigItem<{ row: User; refresh: () => void }>[] =
    [
      {
        key: "edit",
        label: "编辑",
        actionBtnProps: ({ row, refresh }) => ({
          link: true,
          type: "primary",
          onClick: () => handlers.openEdit({ row, onDone: refresh }),
        }),
      },
      {
        key: "remove",
        label: "删除",
        actionBtnProps: ({ row, refresh }) => ({
          link: true,
          type: "danger",
          confirmConfig: { title: `确定删除「${row.name}」？` },
          onClick: async () => {
            await userApi.remove([row.id]);
            refresh();
          },
        }),
      },
    ];

  const listLayoutProps = {
    title: "用户列表",
    api: userApi.list,
    rowKey: "id",
    list: searchList,
    columns: [
      { type: "selection", width: 48 },
      { prop: "name", label: "姓名", minWidth: 160 },
      {
        prop: "role",
        label: "角色",
        width: 120,
        render: ({ row }) =>
          h("span", USER_ROLE_OPTIONS.find((o) => o.value === row.role)?.label),
      },
      { prop: "createdAt", label: "创建时间", width: 170 },
      {
        label: "操作",
        width: 140,
        fixed: "right",
        render: ({ row, exposeInfo }) =>
          h(ActionBtnGroup, {
            configs: rowActions as ActionBtnConfigItem<any>[],
            ctx: { row, refresh: () => exposeInfo.refresh() },
          }),
      },
    ],
    tableMainProps: { pageSizeInit: 10, pageSizeOptions: [10, 20, 50] },
    toolbar: {
      leftExtraButtons: [
        {
          key: "create",
          label: "新增用户",
          actionBtnProps: ({ tableExpose }) => ({
            type: "primary",
            onClick: () =>
              handlers.openEdit({ onDone: () => tableExpose.reload() }),
          }),
        },
        {
          key: "batchRemove",
          label: "批量删除",
          actionBtnProps: ({ selectedList, tableExpose }) => ({
            type: "danger",
            disabled: !selectedList.length,
            confirmConfig: {
              title: `确定删除选中的 ${selectedList.length} 项？`,
            },
            onClick: async () => {
              await userApi.remove(selectedList.map((u) => u.id));
              tableExpose.reload();
            },
          }),
        },
      ],
    },
  } satisfies AppPageListDetailListLayoutProps<User>;

  const props = {
    listLayoutProps,
    modals: userPageModals,
  } satisfies Partial<AppPageListDetailProps>;
  return { props, meta: "用户列表：搜索、分页、新增、编辑、删除" };
};
```

### `src/pages/user/Index.vue`

```vue
<template>
  <AppPageListDetailLayout
    v-bind="config.props"
    v-model:modal-remote="modalRemote"
  />
</template>
<script setup lang="ts">
import {
  AppPageListDetailLayout,
  usePageModalRemote,
} from "@done-coding/forge";
import { useUserPageConfig, type UserPageModals } from "./config";

const { remote: modalRemote, open } = usePageModalRemote<UserPageModals>();
const config = useUserPageConfig({
  openEdit: (payload) => open("userEdit", payload),
});
</script>
```

### `src/pages/user/modals/edit/EditModal.vue`

```vue
<template>
  <ModalForm
    v-model:show="show"
    :title="payload.row ? '编辑用户' : '新增用户'"
    :width="480"
    label-width="72px"
    :data="data"
    :list="list"
    :submit-fn="submit"
  />
</template>
<script setup lang="ts">
import { reactive } from "vue";
import { ElMessage } from "element-plus";
import { ModalForm } from "@done-coding/forge";
import { userApi, type UserForm } from "@/api/user";
import { useUserFormList, type UserEditPayload } from "../../config";

const props = defineProps<{ payload: UserEditPayload }>();
const show = defineModel<boolean>("show", { required: true });

const list = useUserFormList();
const data = reactive<UserForm>({
  name: props.payload.row?.name ?? "",
  role: props.payload.row?.role ?? "member",
});

// 校验通过才会调用；抛错则弹窗不关，正常返回则自动关闭
const submit = async (form: UserForm) => {
  await userApi.save(form, props.payload.row?.id);
  ElMessage.success("已保存");
  props.payload.onDone();
};
</script>
```

## 2. 改成别的样子

| 要什么                         | 怎么改                                                                                                                                                                 |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 右侧带详情                     | 给 `props` 加 `detailApi: (id) => Promise<详情>`，页面里写 `<template #detail="{ data }">`；首条自动选中加 `autoActiveFirst: true`                                     |
| 只要单条详情或表单页           | 换 `AppPageDetail`：`:id`、`:detail-api`、`detail-title`，内容写 `#detail="{ data, loading, refresh }"`，底部固定按钮写 `#detailBottom`                                |
| 列表项自己画（卡片、两行文字） | `listLayoutProps` 加 `customView: true`，`#list="{ listProps }"` 里写 `<ListLayout v-bind="listProps"><template #custom-view-item="{ row }">…</template></ListLayout>` |
| 弹窗改抽屉                     | `ModalForm` 加 `layer-type="drawer"`                                                                                                                                   |
| 表单不在弹窗里                 | `<FormMain :data="data" :list="list" />`，`data` 是 `reactive` 对象，就地更新                                                                                          |
| 导出                           | `toolbar` 加 `exportColumns: [{ prop, label }]`                                                                                                                        |
| 多选后做别的操作               | 照「批量删除」：`actionBtnProps` 的入参有 `selectedList`、`tableExpose`、`pagination`                                                                                  |
| 后端字段名不同                 | 没有映射配置，在 `api` 函数里转成上面的入参与返回                                                                                                                      |

- `tableExpose.reload()` 回第一页重查，`refresh()` 留在当前页重查。
- 按钮的 `onClick` 返回 Promise 时自动 loading；要确认就加 `confirmConfig`。

## 3. 查本文没写到的属性

只搜要用的那个名字，不要整份打开声明文件：

```bash
D="$(dirname "$(realpath node_modules/@done-coding/forge)")"
grep -rn --include='*.d.ts' -B6 'searchSticky?' "$D"/forge-*/types | head -20
```
