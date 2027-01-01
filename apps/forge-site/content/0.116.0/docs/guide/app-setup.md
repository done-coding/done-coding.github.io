# 应用搭建：最小可运行的 forge 应用外壳

> 随 `@done-coding/forge` 发布（`node_modules/@done-coding/forge/docs/app-setup.md`）。项目还没有外壳、或外壳出问题时读本文。写页面见 [页面指南](./page-guide.md)，按钮与颜色的规矩见 [写法约定](./conventions.md)。

一个 forge 应用由这几样接起来：**bridge**（全部配置的接线点）→ **三个 store**（应用、用户、路由权限）→ **路由与守卫** → **`AppLayout`**。下面是不需要登录的最小写法，十个文件，按 0.110.1 实测通过类型检查与浏览器渲染；需要登录时改哪几处见第 7 节。

## 1. 依赖与样式

```bash
pnpm add @done-coding/forge element-plus@2 @element-plus/icons-vue@2 vue@3 vue-router@4 pinia@2 "@done-coding/request-axios@^0.0.2"
```

版本范围照抄：不写会装到最新大版本（如 pinia 4、vue-router 5），超出 forge 的 peer 范围。

pnpm 报 `Ignored build scripts: vue-demi` 并以失败退出时，包其实已装好；Vue 3 不需要这个脚本，在项目根的 `pnpm-workspace.yaml` 里写明不运行即可：

```yaml
allowBuilds:
  vue-demi: false
```

下文用 `@/` 指 `src/`。`create-vite` 新建的项目没有这个别名，两处都要配：

```ts
// vite.config.ts
import { fileURLToPath, URL } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
```

`tsconfig.app.json`（没有这个文件就写在 `tsconfig.json`）的 `compilerOptions` 里加 `"paths": { "@/*": ["./src/*"] }`。

`src/main.ts`：样式顺序是 Element Plus → 暗色变量 → forge → 应用自己的重置；启动时调一次 `setFormComponentType()`（表单项按登记的组件推断类型）。

```ts
import "element-plus/dist/index.css";
import "element-plus/theme-chalk/dark/css-vars.css";
import "@done-coding/forge/style.css";
import "./style.css";
import { createApp } from "vue";
import { createPinia } from "pinia";
import { setFormComponentType } from "@done-coding/forge";
import App from "./App.vue";
import router from "./router";
import { appBridge } from "@/config/bridge";

setFormComponentType();

createApp(App).use(createPinia()).use(router).use(appBridge).mount("#app");
```

`app.use(appBridge)` 不能省：它向全应用提供 bridge，开发环境的页面结构（`window.__FORGE__`、Vue DevTools 的 forge 面板）也在这一步装上。漏了页面照样渲染，但 `window.__FORGE__` 不存在。

`src/style.css`：forge 组件按 border-box 设计，不自带全局重置。

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
body {
  margin: 0;
}
```

`src/router-meta.d.ts`：让路由 `meta` 带上 forge 的字段类型（forge 不替你做）。

```ts
import "vue-router";
import type { AppRouteMeta } from "@done-coding/forge";

declare module "vue-router" {
  interface RouteMeta extends AppRouteMeta {}
}
```

## 2. bridge

`src/config/bridge.ts`。必填项较多（五组布局、亮暗两套颜色、路由、用户信息访问器），没有登录也要给 `userInfoAccess`：

```ts
import { createCoreBridge } from "@done-coding/forge";
import { routes } from "@/router/routes";

/** 应用自己的用户信息形状，forge 只经 userInfoAccess 读写 */
export interface UserInfo {
  token: string;
  refreshToken: string;
  permission: string[];
}

const metaDefault = {
  showHeader: true,
  showFooter: false,
  showSidebar: true,
  showBreadcrumb: false,
  menuShow: true,
  needLogin: false, // 无登录应用：默认所有页都不要登录
};

const light = {
  bodyColor: "#ffffff",
  baseColor: "#1f2329",
  primaryColor: "#409eff",
  successColor: "#67c23a",
  warningColor: "#e6a23c",
  dangerColor: "#f56c6c",
  errorColor: "#f56c6c",
  infoColor: "#909399",
};

export const appBridge = createCoreBridge<UserInfo>({
  APP_BASE_INFO: { name: "My App" },
  APP_ENV_INFO: {
    mode: import.meta.env.MODE,
    isProd: import.meta.env.PROD,
    isDev: import.meta.env.DEV,
  },
  APP_CACHE_CONFIG: { namespace: "my-app" },
  APP_LAYOUT_HEADER_CONFIG: { height: 56 },
  APP_LAYOUT_FOOTER_CONFIG: { height: 48 },
  APP_LAYOUT_SIDEBAR_CONFIG: { width: 220, collapseWidth: 64 },
  APP_LAYOUT_BREADCRUMB_CONFIG: { height: 40 },
  APP_LAYOUT_BODY_CONFIG: {},
  APP_ROUTER_META_DEFAULT_CONFIG: metaDefault,
  APP_ROUTER_CONFIG: {
    isHash: false,
    basePath: "/",
    keepAliveMaxCount: 10,
    metaDefault,
  },
  APP_ROUTER_PATHS_CONFIG: {
    rootPath: "/",
    homePath: "/home",
    loginPath: "/login",
    registerPath: "/register",
    noFoundPath: "/404",
    noPermissionPath: "/403",
    loginNoCheckPath: [],
    authNoCheckPath: [],
  },
  APP_THEME_CONFIG: {
    light,
    dark: { ...light, bodyColor: "#141414", baseColor: "#e5eaf3" },
  },
  routes, // 嵌套路由树，与交给 createRouter 的是同一份
  getUserInfoInitFn: () => ({ token: "", refreshToken: "", permission: [] }),
  userInfoAccess: {
    token: { get: (u) => u.token ?? "", set: (u, token) => ({ ...u, token }) },
    refreshToken: {
      get: (u) => u.refreshToken ?? "",
      set: (u, refreshToken) => ({ ...u, refreshToken }),
    },
    permission: { get: (u) => u.permission ?? [] },
  },
});
```

- `APP_ENV_INFO.isDev` 由应用从自己的 `import.meta.env` 推出来交给 forge：开发期诊断与页面结构（`window.__FORGE__.page()`）都看它。
- `APP_CACHE_CONFIG.namespace` 是本地存储前缀，同域多个应用要各不相同；用了开屏插件时与插件的 `namespace` 相同。
- 颜色写在这里，页面样式里只用 `--dc-core-*` 变量引用它们（见写法约定）。

## 3. 三个 store

`src/store/index.ts`：

```ts
import {
  createAppStore,
  createRoutePermissionStore,
  createUserStore,
} from "@done-coding/forge";
import { appBridge, type UserInfo } from "@/config/bridge";

export const useAppStore = createAppStore({ bridge: appBridge });

export const useUserStore = createUserStore<UserInfo>({ bridge: appBridge });

const paths = appBridge.APP_ROUTER_PATHS_CONFIG;
export const useRoutePermission = createRoutePermissionStore({
  bridge: appBridge,
  useUserStore,
  paths: {
    login: paths.loginPath,
    noPermission: paths.noPermissionPath,
    loginNoCheck: [...paths.loginNoCheckPath],
    authNoCheck: [...paths.authNoCheckPath],
  },
});
```

不要在 `App.vue` 的 setup 里调 `useRoutePermission()`：守卫在第一次导航时会创建它；提前创建会在首次导航完成前跳登录页，丢掉深链接的原地址。

## 4. 路由与守卫

`src/router/routes.ts`：登录页、403、404 **必须注册成路由**（`createGuard` 安装时检查，缺了直接抛错并点名）；它们和注册页自动免登录、免权限检查，不用写进白名单。每条路由都要有 `meta`（至少 `title`），重定向路由也不例外，bridge 据此生成菜单与权限表。进菜单的一级路由给 `menu.icon`：侧栏收起时（手动收起，或屏幕宽度小于 768px 自动收起）只显示图标，没给就显示菜单名首字。

```ts
import { HomeFilled } from "@element-plus/icons-vue";
import type { RouteRecordRaw } from "vue-router";

/** 兜底页：不进菜单，不显示侧栏 */
const special = (path: string, title: string): RouteRecordRaw => ({
  path,
  component: () => import("@/pages/Status.vue"),
  meta: { title, menu: { show: false }, layout: { sidebar: false } },
});

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: "/home",
    meta: { title: "首页", menu: { show: false } },
  },
  {
    path: "/home",
    component: () => import("@/pages/Home.vue"),
    meta: { title: "首页", menu: { icon: HomeFilled } },
  },
  special("/login", "登录"),
  special("/403", "无权限"),
  special("/404", "页面不存在"),
];
```

`src/router/index.ts`：

```ts
import { createRouter, createWebHistory } from "vue-router";
import { createGuard } from "@done-coding/forge";
import { appBridge } from "@/config/bridge";
import { useRoutePermission } from "@/store";
import { routes } from "./routes";

const router = createRouter({ history: createWebHistory(), routes });

createGuard(router, { bridge: appBridge, useRoutePermission });

export default router;
```

守卫的顺序：地址没有匹配任何路由 → 去 404（带 `target`）；需要登录而没登录 → 去登录页（带 `from`）；没权限 → 去 403。`from` / `target` 的值编码了两次，取用时先 `decodeURIComponent` 一次再跳转。

## 5. `AppLayout`

`src/App.vue`：`AppLayout` 自己渲染路由出口与页面缓存，不要再放 `<router-view>`。不传 `watermark-content` 就没有水印。

```vue
<template>
  <AppLayout
    :bridge="appBridge"
    :app-store="appStore"
    :user-store="userStore"
  />
</template>
<script setup lang="ts">
import { AppLayout } from "@done-coding/forge";
import { appBridge } from "@/config/bridge";
import { useAppStore, useUserStore } from "@/store";

const appStore = useAppStore();
const userStore = useUserStore();
</script>
```

顶栏自带亮暗切换（`AppTheme`）；装了主题插件时同一处出现风格下拉，见 [kit 与插件选型](./kits.md)。

## 6. 第一个页面

`src/pages/Home.vue`（页面级组件怎么选见页面指南第 1 节）：

```vue
<template>
  <AppPageDetail detail-title="首页">
    <template #detail>
      <p>欢迎使用。</p>
      <ActionBtn type="primary" @click="hello">点我</ActionBtn>
    </template>
  </AppPageDetail>
</template>
<script setup lang="ts">
import { ElMessage } from "element-plus";
import { ActionBtn, AppPageDetail } from "@done-coding/forge";

// 返回 Promise 时按钮自动 loading
const hello = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  ElMessage.success("你好");
};
</script>
```

`ActionBtn` 的点击写 `@click` 或 `:onClick`；写成 `:on-click` 不会生效，也不报类型错误。

`src/pages/Status.vue`（登录、403、404 共用的占位页）：

```vue
<template>
  <AppPage>
    <h2>{{ title }}</h2>
    <RouterLink to="/home">回首页</RouterLink>
  </AppPage>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { AppPage, routeTitleText } from "@done-coding/forge";

const route = useRoute();
const title = computed(() => routeTitleText(route.meta.title));
</script>
```

## 7. 需要登录时改哪几处

1. `config/bridge.ts`：定义 `LoginParams`，写成 `createCoreBridge<UserInfo, LoginParams>(...)`，`metaDefault.needLogin` 改为 `true`。
2. `store/index.ts`：写成 `createUserStore<UserInfo, LoginParams>(...)`；创建 store 之前登记后端调用（`getUserInfoApi` 必须有，用户登录后立即调用）：

   ```ts
   appBridge.register({
     loginApi: (params: LoginParams) => api.login(params), // 返回 Partial<UserInfo>
     getUserInfoApi: () => api.me(),
     logoutApi: () => api.logout(),
     refreshTokenApi: (refreshToken) => api.refresh(refreshToken),
   });
   ```

3. `App.vue`：bridge 带了 `LoginParams` 后，把用户 store 断言成 `AppLayoutUserStoreSlice<UserInfo>`（从 `@done-coding/forge` 导入类型）再传给 `AppLayout`。
4. 登录页换成真页面：调 `userStore.login(params)`，成功后跳回 `decodeURIComponent(route.query.from)`，没有就去首页；登录路由的 `meta.layout` 关掉顶栏与侧栏。
5. 个别页面公开：把它的路径（带参路由写模式，如 `/share/:id`）同时写进 `loginNoCheckPath` 与 `authNoCheckPath`。
6. 页面要权限时在路由 `meta.permission` 里写权限码；用户的权限列表经 `userInfoAccess.permission` 读出。没写 `permission` 的页面视为放行。

## 8. 检查外壳是否接对

- 类型检查通过；打开首页没有控制台报错。
- 打开一个不存在的地址，落到 404 页。
- 开发环境浏览器里运行 `window.__FORGE__.page()`：`route` 是当前路由，`nodes` 里是页面用的页面级组件。`window.__FORGE__` 不存在时，检查 `main.ts` 有没有 `app.use(appBridge)`。

## 9. 首屏：用开屏插件避免白屏

应用是脚本渲染的，脚本下载完之前页面是白的，手机慢网下尤其明显。在 `vite.config.ts` 里加开屏插件，它在构建时往 `index.html` 的空挂载容器里放一个纯 CSS 图标动画，应用挂载时自动消失：

```ts
import { splashPlugin } from "@done-coding/forge/vite";

export default defineConfig({
  // namespace 与传给 bridge 的 APP_CACHE_CONFIG.namespace 相同，开屏据此跟随记住的明暗
  plugins: [vue(), splashPlugin({ namespace: "my-app" })],
});
```

其余影响首屏的写法：

- 路由组件一律写成 `() => import("...")`；流程、对话这类大包只在用到的页面里引入，不要在 `main.ts` 里引入它们的脚本。
- 不要给首页代码加 `modulepreload`：慢网下它会和入口脚本抢带宽，实测第一次出现画面反而更晚。
- 工具函数用 `lodash-es`，不要再装 `lodash`：前者 Element Plus 已经带着，后者会多打一份。
