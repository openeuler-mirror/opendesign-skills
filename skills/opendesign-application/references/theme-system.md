> ← 返回 [SKILL.md](../SKILL.md)

# 主题系统集成

本页讲清 OpenDesign 主题系统在工程中的完整集成：`createTheme` 插件注册（SPA 与 Nuxt 两种形态）、`useTheme()` composable、SSR 守卫与默认主题、社区切换、`OHeaderTheme` 主题开关。所有代码来自 `templates/` 下的可运行脚手架，可直接复用。`createTheme` / `useTheme` 的完整参数与返回项表格见 opendesign-plus 技能（`@opendesign-plus/composables`），本页只讲工程集成视角，不重复组件 API 细节。

---

## 1. 主题机制回顾

OpenDesign 有六套独立主题（对应六个开源社区），每套分 light / dark 两模式：

- **社区标识**：`e` / `a` / `k` / `m` / `g` / `u`（项目初始化时选定一套）
- **模式**：`light` / `dark`（运行时切换）
- **完整主题标识**：`社区.模式`，如 `e.light`、`e.dark`
- **驱动方式**：`<html data-o-theme="e.light">`，组件库所有 CSS 变量按此属性切换

**项目初始化选社区，运行时只切 light/dark，不在六社区间切换。** 切换社区的同步点见第 6 节（Nuxt 3 处、SPA 2 处）；六套官方主题都不符合品牌取值时的自建品牌主题接入见第 7 节。

业务代码**不直接操作** `document.documentElement.setAttribute`，统一走 `useTheme()` 暴露的 `setTheme` / `toggleTheme`——`<html>` 上的 `data-o-theme` 属性与主题 cookie 都由 `createTheme` 插件维护。

---

## 2. `createTheme` 插件

主题管理不使用 Pinia store，由 `@opendesign-plus/composables` 的 `createTheme` Vue 插件承担：

| 职责 | 说明 |
|------|------|
| 初始化 | 读 `cookieKey` 对应 cookie；无记录则跟随系统 `prefers-color-scheme`；确定模式后写入 DOM（首次不落盘） |
| DOM 同步 | 按当前模式把 `attributeLightValue` / `attributeDarkValue` 写到 `<html>` 的 `data-o-theme` 属性 |
| 模式持久化 | `setTheme` 切换时按配置写 cookie（会话级，不设过期时间——浏览器重开后按初始化逻辑重定） |
| 对外 API | install 时把 `theme` / `isLight` / `isDark` / `setTheme` / `toggleTheme` provide 给全应用，组件内用 `useTheme()` 取回 |

两套模板的注册配置完全一致：

```typescript
createTheme({
  cookieKey: 'opendesign-theme',
  cookieDomain: typeof window !== 'undefined' ? window.location.hostname : '',
  attribute: 'data-o-theme',
  attributeLightValue: 'e.light',
  attributeDarkValue: 'e.dark',
})
```

两个易错配置：

- **`attributeLightValue` / `attributeDarkValue` 必须与引入的 token 主题取值对齐**（如 `e.light` / `e.dark`）。这两个参数缺省时默认写 `light` / `dark`，而 token CSS 的选择器是 `[data-o-theme="e.light"]`——不配会导致切换后 token 不生效。
- **`cookieKey` 与 `cookieDomain` 缺一不可，且 `cookieDomain` 不能传空串**——传当前站点主机名（`window.location.hostname`）或父域（如 `.example.com`）。空串会触发控制台告警且 `setTheme` 只改 DOM、不落盘，刷新后回退到系统偏好。

**SSR 守卫在 `createTheme` 内部**：插件已做 `typeof window !== 'undefined'` 守卫，SSR 时仅 provide 符号、不执行 DOM 与 cookie 操作，因此 Nuxt 侧可以放心把插件注册成全栈插件（见第 4 节）。

---

## 3. SPA 注册（`templates/vue-spa/src/main.ts`）

SPA 在入口 `main.ts` 注册插件（与 Pinia、Router 同级）：

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createTheme } from '@opendesign-plus/composables'
import App from './App.vue'
import router from './router'

// ……样式引入（顺序见 getting-started.md「样式引入顺序」红线）……

const app = createApp(App)

app.use(createPinia())
app.use(router)

// —— 主题初始化（createTheme 管理 data-o-theme 属性 + cookie 持久化）——
// attributeLightValue / attributeDarkValue 与 Token CSS 的 data-o-theme 值对齐
app.use(createTheme({
  cookieKey: 'opendesign-theme',
  cookieDomain: window.location.hostname,
  attribute: 'data-o-theme',
  attributeLightValue: 'e.light',
  attributeDarkValue: 'e.dark',
}))

app.mount('#app')
```

> SPA 模板同时在 `main.ts` 注册 `v-analytics` 埋点指令（no-op 实现）——`@opendesign-plus/components` 的 `OHeader` 内部 `resolveDirective('analytics')` 需要该指令已注册，缺了会报 `Failed to resolve directive: analytics` 警告。

---

## 4. Nuxt 注册（`templates/nuxt/app/plugins/theme.ts` 全栈插件）

Nuxt 把插件注册放进 `app/plugins/theme.ts`（**不带 `.client` 后缀的全栈插件**）：

```typescript
// app/plugins/theme.ts
import { createTheme } from '@opendesign-plus/composables'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(createTheme({
    cookieKey: 'opendesign-theme',
    cookieDomain: typeof window !== 'undefined' ? window.location.hostname : '',
    attribute: 'data-o-theme',
    attributeLightValue: 'e.light',
    attributeDarkValue: 'e.dark',
  }))
})
```

### 为什么是全栈插件而不是 `.client`

主题插件曾用 `theme.client.ts`（仅客户端），结果 SSR 渲染时 `useTheme()` 找不到 inject 符号、控制台告警。改成全栈插件后，SSR 期间 `createTheme` 也完成 provide（内部 SSR 守卫保证不碰 DOM），客户端在插件初始化阶段（hydration 前）接管 DOM 属性与 cookie 读写。

### SSR 默认主题：`app.vue` 的 `useHead`

SSR 期间 `createTheme` 不写 DOM，`data-o-theme` 的初始值由 `app.vue` 的 `useHead` 只在服务端输出（`import.meta.server`），客户端不再用 `useHead` 写该属性——否则 hydration 会把 `createTheme` 已按 cookie/系统偏好设置的属性重置回 `e.light`：

```typescript
// app/app.vue（节选）
if (import.meta.server) {
  useHead({
    htmlAttrs: {
      'data-o-theme': 'e.light',
    },
  })
}
```

**静态首屏与客户端接管**：SSG 生成的 HTML 固定带 `data-o-theme="e.light"` 与正文、样式链接；浏览器接管时客户端 `createTheme` 在 Nuxt 插件初始化阶段（hydration 前）读取主题 cookie，没有 cookie 就跟随系统 `prefers-color-scheme`，把属性设为 `e.light` / `e.dark`。因此首次访问且系统偏好深色时，静态 HTML 先按浅色显示，浏览器接管后切到深色——服务端输出与客户端首帧可能不同步，属已知边界；主题切换只改 `data-o-theme` 与 token，不得隐藏整页或正文来避免切换。验收时同时看原始 HTML 的属性与正文，以及浏览器里初始化、切换后的实际主题（含刷新后 cookie 保持）。

### `OPlusConfigProvider` 接线

`@opendesign-plus` 的 `OHeader` / `OFooter` 等站点级组件需要一个 locale/theme 上下文：根组件用 `OPlusConfigProvider` 包裹，`:theme` 接入 `useTheme()` 的当前主题。Nuxt 在 `app.vue`、SPA 在 `App.vue`，写法一致：

```vue
<script setup lang="ts">
import { OPlusConfigProvider } from '@opendesign-plus/components'
import { useTheme } from '@opendesign-plus/composables'

const { theme } = useTheme()
</script>

<template>
  <OPlusConfigProvider :theme="theme">
    <!-- Nuxt：NuxtLayout + NuxtPage；SPA：DefaultLayout + RouterView -->
  </OPlusConfigProvider>
</template>
```

---

## 5. `useTheme()` 与 `OHeaderTheme` 主题开关

### `useTheme()` API 速查

| 成员 | 类型 | 说明 |
|------|------|------|
| `theme` | 当前模式的响应式引用 | 取值 `'light'` / `'dark'` |
| `isLight` / `isDark` | computed | 当前是否浅色 / 深色 |
| `setTheme(theme)` | `(theme, storage?) => void` | 设置模式；`storage` 为 true 且 cookie 配置齐全时落盘 |
| `toggleTheme()` | `() => void` | 在 light / dark 间翻转 |

在任意组件中调用（须在 `createTheme` 安装之后，否则控制台告警且注入为空）：

```typescript
import { useTheme } from '@opendesign-plus/composables'
const { theme, isDark, setTheme, toggleTheme } = useTheme()
```

> ⚠️ `@opendesign-plus/components` 内部也导出一个同名 `useTheme`（读 `OPlusConfigProvider` 注入、管代码高亮主题），与本文这份**不是同一个函数**。页面明暗切换、`data-o-theme`、cookie 一律走 `@opendesign-plus/composables` 这份。

### `OHeaderTheme`：Header 上的主题开关

主题开关 UI 不再是独立的 `ThemeToggle.vue`（OSwitch），由 `@opendesign-plus/components` 的 `OHeaderTheme` 承担，放进 `OHeader` 的 `#toolbar`（桌面端）或 `OHeaderMobile` 的 `#tool`（移动端）slot。它是受控组件：`:theme` 传入当前模式、`@change` 回调里调 `setTheme`。以脚手架 `AppHeader.vue` 为例（节选）：

```vue
<script setup lang="ts">
import { OHeader, OHeaderMobile, OHeaderTheme } from '@opendesign-plus/components'
import { useTheme } from '@opendesign-plus/composables'

const { theme, setTheme } = useTheme()

const onChangeTheme = (val: string) => {
  setTheme(val as 'light' | 'dark')
}
</script>

<template>
  <OHeader :logo="logoUrl" :nav-data="navData" :active-index="activeIndex"
    community="OpenDesign" @go-home="goHome" @handle-click="handleNavClick">
    <template #toolbar>
      <OHeaderTheme type="common" :theme="theme" @change="onChangeTheme" />
    </template>
  </OHeader>
</template>
```

`OHeader` / `OHeaderMobile` / `OHeaderTheme` 的完整 props、events 与形态切换见 opendesign-plus 技能，本页不重复。

---

## 6. 社区切换

切换社区（如从 openEuler `e` 换到 Ascend `a`）需要同步修改的引入点与配置点：

**Nuxt（3 处）**：

1. `nuxt.config.ts` 的 token CSS 引入：`e.light.token.css` → `a.light.token.css`，dark 同理
2. `app/plugins/theme.ts` 的 `attributeLightValue` / `attributeDarkValue`：`e.light` / `e.dark` → `a.light` / `a.dark`
3. `app/app.vue` 的 `useHead` 默认 `data-o-theme` 值：`e.light` → `a.light`

**Vite SPA（2 处）**：

1. `src/main.ts` 的 token CSS 引入
2. `src/main.ts` 的 `createTheme` 的 `attributeLightValue` / `attributeDarkValue`

> 不在六社区间运行时切换——每套主题的色板、圆角、字体都不同，运行时切换会导致整站视觉跳变。

---

## 7. 自建品牌主题接入

六套官方主题都不符合品牌取值时，不走社区切换，而是自建品牌主题：fork 一套官方主题的 token JSON 改值、用 `gen:token` 生成自有前缀（如 `v.light` / `v.dark`）的两档主题 CSS。token 源怎么起步、`data-o-theme` 取值规则（必须点分前缀，裸 `light` / `dark` 会丢组件链个别规则；`-raw` 两个派生变量须源自带）、键集合防呆与装配审计，见 **opendesign-tokens** skill 的 [自定义品牌主题参考](../../opendesign-tokens/references/tokens-custom.md)。本页只讲工程接入侧的三件事：

1. **引入位置**：自建两档主题 CSS 顶替官方主题 CSS 在样式引入顺序里的位置（顺序红线不变：Token → 字体 → 组件样式 → plus 组件样式 → 全局样式）。响应式与鸿蒙字体继续引上游包产物（`@opensig/opendesign-token/themes/responsive.token.css` 与字体 CSS）——自建产物不含这两者，装配入口须显式引入。
2. **createTheme 取值**：`attributeLightValue` / `attributeDarkValue` 配自建值（如 `v.light` / `v.dark`），与产物选择器 `[data-o-theme="v.light"]` 对齐——同第 2 节的对齐要求。`createTheme` 与 `OHeaderTheme` 的主题值全部可配置、无硬编码，接入自建主题不需要改组件链。
3. **同步点**：与第 6 节社区切换清单同构，值换成自建档——Nuxt 三处（`nuxt.config.ts` 的 token CSS 引入、`app/plugins/theme.ts` 的 attribute 两值、`app/app.vue` 的 `useHead` 默认 `data-o-theme`）；SPA 两处（`src/main.ts` 的引入与 attribute 两值）。

---

## 8. 常见坑

| 坑 | 现象 | 修正 |
|----|------|------|
| `attributeLightValue` / `attributeDarkValue` 缺省或配成 `light` / `dark` | 切换后 token 不生效（token 选择器是 `[data-o-theme="e.light"]`） | 与引入的 token 主题取值对齐（`e.light` / `e.dark`） |
| `cookieKey` / `cookieDomain` 缺一或 `cookieDomain` 为空串 | 控制台告警；`setTheme` 只改 DOM 不落盘，刷新后回退（初始化按 cookie → 系统偏好重定） | 两参都传，`cookieDomain` 传当前主机名或父域（如 `window.location.hostname` / `.example.com`） |
| 改社区只改了 token CSS 引入 | `createTheme` 属性值还是旧社区，切 dark 后 token 选择器不命中 | 按第 6 节同步全部同步点（Nuxt 3 处 / SPA 2 处） |
| Nuxt 主题插件用 `theme.client.ts`（仅客户端） | SSR 渲染时 `useTheme()` 报 inject 符号未找到警告 | 用全栈 `plugins/theme.ts`，`createTheme` 内部自带 SSR 守卫 |
| 用了组件包的同名 `useTheme` | 主题切换不落 `data-o-theme` / cookie | 明暗切换一律用 `@opendesign-plus/composables` 的 `useTheme` |
| 为防主题切换闪烁把正文隐藏到 `onMounted` 后或空 `#fallback` 的 `<ClientOnly>` | 静态 HTML 缺正文，首屏空白或只有壳 | 正文留在预渲染内容里；主题只改属性与 token，客户端专属部分（如导航栏）用可读的 `#fallback` |
| 客户端 `useHead` 也写 `data-o-theme="e.light"` | hydration 把 `createTheme` 按 cookie/系统偏好设置的属性重置回 `e.light`（class 可能仍是 dark，属性与 class 不一致） | 仅在 `import.meta.server` 时用 `useHead` 输出默认属性，客户端交给 `createTheme` |
| 自建主题值用裸 `light` / `dark`，或 token 源漏带 `-raw` 两条 | 暗色下 OTable 固定列阴影等个别规则失效，难以排查 | 主题值用点分前缀（如 `v.light` / `v.dark`）、token 源自带 `--o-color-control2-light-raw` 与 `--o-color-fill2-raw`——见 opendesign-tokens skill 的自定义品牌主题参考 |

---

> 本页 API 行为以脚手架所钉版本为准：`@opendesign-plus/components@0.0.1-rc.62` + `@opendesign-plus/composables@0.0.1-rc.10`。
