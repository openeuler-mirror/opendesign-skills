> ← 返回 [SKILL.md](../SKILL.md)

# 起手：依赖安装与入口配置

本页指导从零接入 OpenDesign 的第一步：装包、引入样式、初始化主题、跑通最小示例。所有代码片段均来自 `templates/` 下的可运行脚手架。

---

## 1. 安装依赖

```bash
pnpm add @opensig/opendesign @opensig/opendesign-token
pnpm add @opendesign-plus/components @opendesign-plus/composables js-cookie
pnpm add pinia @vueuse/core vue-router  # SPA
# 或 SSR 项目：
pnpm add pinia @pinia/nuxt @vueuse/nuxt  # Nuxt（Pinia / VueUse 模块自动注册）
pnpm add -D sass-embedded               # SCSS 支持（两套均必装）
```

| 包 | 用途 | 必要性 |
|----|------|--------|
| `@opensig/opendesign` | 组件库本体 | 必需 |
| `@opensig/opendesign-token` | 主题 Token CSS 变量 + 鸿蒙字体 | 必需 |
| `@opendesign-plus/components` | 站点级组件（OHeader / OFooter / OHeaderTheme / OPlusConfigProvider）及其样式 | 必需 |
| `@opendesign-plus/composables` | 主题管理（`createTheme` 插件 + `useTheme()`） | 必需 |
| `js-cookie` | `createTheme` 的主题 cookie 读写依赖 | 必需 |
| `pinia` | 业务状态管理（主题管理已由 `createTheme` 承担） | 推荐 |
| `@vueuse/core` / `@vueuse/nuxt` | `useScreen()` 等运行时响应式工具 | 推荐 |
| `vue-router` | SPA 多页面路由（Nuxt 用文件路由，无需安装） | SPA 必需 |
| `sass-embedded` | 编译 `<style lang="scss">` 与 mixin | 必需 |

> Nuxt 项目通过 `@pinia/nuxt` 模块自动注册 Pinia，无需 `app.use(createPinia())`。

---

## 2. 样式引入顺序（红线）

**顺序不可调换**，原因见注释：

```typescript
// 0. CSS Reset：归零 UA 默认样式，必须在 Token 之前确保归零最早生效
import './assets/styles/reset.scss'
// 1. 主题 Token：提供 --o-color-* / --o-r-* 等 CSS 变量，并自动 @import 响应式 token
import '@opensig/opendesign-token/themes/e.light.token.css'
import '@opensig/opendesign-token/themes/e.dark.token.css'
// 2. 鸿蒙字体（分片加载，按 unicode-range 切片懒加载）
import '@opensig/opendesign-token/fonts/font-harmony.css'
// 3. OpenDesign 组件库 OpenEuler 主题样式（使用上述 Token 变量，含 OButton/OInput/ODivider 等基础组件）
import '@opensig/opendesign/es/theme/openeuler/index.css'
// 4. @opendesign-plus 组件样式（OHeader/OFooter/OHeaderTheme 等站点级组件，来自 @opendesign-plus/components 包）
import '@opendesign-plus/components/styles'
// 5. 项目全局样式（可在上述基础上覆盖）
import './assets/styles/global.scss'
```

| 步骤 | 作用 | 顺序原因 |
|------|------|---------|
| 0. CSS Reset | 归零 UA 默认 margin/padding/list-style，防御溢出与基线偏移 | 必须最早，后续所有样式在归零基线上叠加 |
| 1. Token CSS | 定义 `--o-*` 变量 | Reset 之后、组件之前，后续样式都依赖这些变量 |
| 2. 鸿蒙字体 | `@font-face` 声明 + 字重注册 | 在组件样式前，避免组件文字回退到系统字体 |
| 3. 组件库样式 | 组件视觉规则，引用 Token 变量 | 必须在 Token 之后，否则变量未定义 |
| 4. @opendesign-plus 组件样式 | 站点级组件（OHeader / OFooter / OHeaderTheme）的样式，同样消费 Token 变量 | 在 Token 之后、项目全局样式之前 |
| 5. 全局样式 | body 基线 + 全局渲染类规则（如 `.o-form .o-input` 宽度） | 最后，可覆盖组件库默认 |

> ⚠️ 把组件样式放在 Token 之前，组件会拿到未定义的 CSS 变量，视觉完全错乱。

### 社区主题选择

上方示例是 openEuler 社区（`e`）。六个社区对应的 token 文件名前缀：

| 社区 | 前缀 | token 文件 |
|------|------|-----------|
| openEuler | `e` | `e.light.token.css` / `e.dark.token.css` |
| Ascend | `a` | `a.light.token.css` / `a.dark.token.css` |
| Kunpeng | `k` | `k.light.token.css` / `k.dark.token.css` |
| MindSpore | `m` | `m.light.token.css` / `m.dark.token.css` |
| openGauss | `g` | `g.light.token.css` / `g.dark.token.css` |
| openUBMC | `u` | `u.light.token.css` / `u.dark.token.css` |

**项目初始化时选定一套，运行时只在 light/dark 间切换，不在六社区间切换。** 切换社区需同时更换引入的 token 文件与 `createTheme` 的 `attributeLightValue` / `attributeDarkValue`（Nuxt 另含 `app.vue` 的 `useHead` 默认值，同步点清单见 [theme-system.md](theme-system.md)）。

---

## 3. Vite SPA 入口（`main.ts`）

```typescript
// src/main.ts
import {createApp} from 'vue'
import {createPinia} from 'pinia'
import {createTheme} from '@opendesign-plus/composables'
import App from './App.vue'
import router from './router'

// —— CSS Reset（归零 UA 默认样式，必须在 Token 之前确保归零最早生效）——
import './assets/styles/reset.scss'
// —— OpenDesign 样式（顺序不可调换：Token 必须先于组件样式）——
// 1. 主题 Token：提供 --o-color-* / --o-r-* 等 CSS 变量，并自动 @import 响应式 token
import '@opensig/opendesign-token/themes/e.light.token.css'
import '@opensig/opendesign-token/themes/e.dark.token.css'
// 2. 鸿蒙字体（分片加载，按 unicode-range 切片懒加载）
import '@opensig/opendesign-token/fonts/font-harmony.css'
// 3. OpenDesign 组件库 OpenEuler 主题样式（使用上述 Token 变量，含 OButton/OInput/ODivider 等基础组件）
import '@opensig/opendesign/es/theme/openeuler/index.css'
// 4. @opendesign-plus 组件样式（OHeader/OFooter/OHeaderTheme 等布局组件）
import '@opendesign-plus/components/styles'
// 5. 项目全局样式（可在上述基础上覆盖）
import './assets/styles/global.scss'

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

// —— v-analytics 埋点指令（no-op 实现，实际项目可替换为真实埋点逻辑）——
// @opendesign-plus/components 的 OHeader 内部 resolveDirective('analytics') 需要此指令已注册
app.directive('analytics', {
  mounted() {
    // no-op: 实际项目可在此处初始化埋点监听
  },
})

// —— 可选：全局圆角风格（Ascend 社区用 'pill' 全圆角）——
// import { initRound } from '@opensig/opendesign'
// initRound('pill')

app.mount('#app')
```

> 主题插件、`OPlusConfigProvider` 接线与 `OHeaderTheme` 开关的完整说明见 [theme-system.md](theme-system.md)。SPA 模板还包含 `src/router/index.ts`（`createWebHistory` + 懒加载多页面路由）与 `src/data/nav.ts` / `src/data/footer.ts`（OHeader / OFooter 数据配置）。

---

## 4. Nuxt 入口（`nuxt.config.ts`）

Nuxt 没有 `main.ts`，样式在 `nuxt.config.ts` 的 `css` 数组引入，**数组顺序即输出顺序**：

```typescript
// nuxt.config.ts
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  modules: ['@pinia/nuxt', '@vueuse/nuxt'],
  alias: {
    '#icons': fileURLToPath(new URL('./app/icon-components', import.meta.url)),
  },
  css: [
    // —— OpenDesign 样式（顺序不可调换：CSS Reset → Token → 字体 → 组件 → @opendesign-plus → 全局）——
    '~/assets/styles/reset.scss',
    // 1. 主题 Token
    '@opensig/opendesign-token/themes/e.light.token.css',
    '@opensig/opendesign-token/themes/e.dark.token.css',
    // 2. 鸿蒙字体（会在 Nuxt dev/SSR 经 Node 原生 ESM loader 加载，Node 无法识别 .css 扩展名导致启动报错，
    //    若遇启动错误改用 font-harmony.css 的非分片版本，或仅在客户端注入）
    '@opensig/opendesign-token/fonts/font-harmony.css',
    // 3. OpenDesign 组件库 OpenEuler 主题样式
    '@opensig/opendesign/es/theme/openeuler/index.css',
    // 4. @opendesign-plus 组件样式（OHeader/OFooter/OHeaderTheme 等布局组件）
    '@opendesign-plus/components/styles',
    // 5. 项目全局样式
    '~/assets/styles/global.scss',
  ],
  vite: {
    optimizeDeps: { include: ['@opensig/opendesign', '@opendesign-plus/components'] },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/styles/mixin/common.scss" as *;
            @use "~/assets/styles/mixin/font.scss" as *;
            @use "~/assets/styles/mixin/screen.scss" as *;
          `,
        },
      },
    },
  },
})
```

> Nuxt 的 Pinia 通过 `@pinia/nuxt` 模块自动注册，无需 `app.use(createPinia())`。`@vueuse/nuxt` 同理自动注册 VueUse composables。主题初始化不在 `nuxt.config.ts`——由 `app/plugins/theme.ts` 全栈插件注册 `createTheme`（`app.vue` 的 `useHead` 设 SSR 默认 `data-o-theme`），详见 [theme-system.md](theme-system.md)。
>
> 组件导入：OpenDesign 组件从 `@opensig/opendesign`、`@opendesign-plus/components` 显式导入；`app/components/` 下的项目组件由 Nuxt 自动导入；自定义图标从 `#icons` 别名导入（指向 `app/icon-components/`，见 [conventions.md](conventions.md)「1.6 图标使用规范」）。

---

## 5. `initRound` 全局圆角

引入组件后，可通过 `initRound` 全局设置大部分组件的圆角风格：

```typescript
import { initRound } from '@opensig/opendesign'

// 'pill' = 全圆角（胶囊形），通常在 Ascend 社区使用
// 不调用则用各组件默认圆角
initRound('pill')
```

| 值 | 表现 | 典型社区 |
|----|------|---------|
| `'pill'` | 全圆角（高度的一半） | Ascend |
| 不调用 | 各组件默认小圆角 | openEuler / 其他 |

> 在 SPA 的 `main.ts`、Nuxt 的 plugin 中调用一次即可。

---

## 6. `useScreen()` 运行时响应式检测

除了 SCSS mixin 的 CSS 层面响应式，OpenDesign 还提供 `useScreen()` composable 用于**运行时条件渲染和样式绑定**：

```typescript
import { useScreen } from '@opensig/opendesign'

const { isPhonePad, isPhonePadSize, isPhoneSize, isPadSize, isTouchDevice, isHoverDevice } = useScreen()
```

| 属性 | 条件 | 用途 |
|------|------|------|
| `isPhonePad` | ≤1200px + 触控设备 | 组件内部响应式判断的核心阈值 |
| `isPhonePadSize` | ≤840px（纯屏幕尺寸） | 小屏布局切换 |
| `isPhoneSize` | ≤600px | 手机专属布局 |
| `isPadSize` | 601–1200px | 平板布局 |
| `isTouchDevice` | 触控能力检测 | hover → click 降级判断 |
| `isHoverDevice` | 悬停能力检测 | 是否可展示 tooltip 等 hover 组件 |

**常见用法**：

```vue
<!-- 条件渲染：移动端简化布局 -->
<div v-if="isPhonePadSize" class="compact-layout">...</div>
<div v-else class="standard-layout">...</div>

<!-- 条件样式绑定 -->
<OButton :variant="isPhonePad ? 'text' : 'solid'" />
```

> ⚠️ **Nuxt SSR 注意**：`useScreen()` 内部调用 `matchMedia`，SSR 时不可用。**关键内容**含 `useScreen()` 条件渲染时必须用 `<ClientOnly>` 包裹，`#fallback` 写与默认桌面一致的可读内容（不要留空），关键正文不要放到 `onMounted` 后才渲染；**非关键、允许客户端接管后才出现的部分**（如模板 `AppHeader` 的导航栏）可用 `isMounted` 分支挂载后渲染，不必 `<ClientOnly>`。纯样式变化（字号、间距、列数）优先用 SCSS mixin 与响应式 token，在静态 HTML 加 CSS 时已生效。

---

## 7. 最小可运行示例

确认集成成功的最小 SFC——一个全 token 驱动的按钮：

```vue
<script setup lang="ts">
import { OButton } from '@opensig/opendesign'
</script>

<template>
  <div class="hello">
    <OButton color="primary" variant="solid" @click="() => {}">
      OpenDesign 已就绪
    </OButton>
  </div>
</template>

<style lang="scss" scoped>
.hello {
  padding: var(--o-gap-5);
  background-color: var(--o-color-fill1);
}
</style>
```

---

## 8. 验证集成成功

1. **启动 dev server**：`pnpm dev`
2. **检查 `<html>` 标签**：浏览器 DevTools 看 `<html data-o-theme="e.light">`（或你选的社区.模式）是否生效
3. **切换主题**：点击 Header 上的 `OHeaderTheme` 主题开关（见 [theme-system.md](theme-system.md)），观察按钮颜色、背景色自动变化
4. **检查 CSS 变量**：DevTools Elements 面板查 `--o-color-primary1` 是否有值
5. **缩放窗口**：响应式 token（`--o-r-*`）应自动适配字号 / 间距
6. **生产构建**：Nuxt 模板在 SSR 与 SSG 中二选一——SSR 执行 `pnpm build` 后用 `node .output/server/index.mjs` 启动并访问页面；SSG 执行 `pnpm generate` 后把 `.output/public/` 作为静态站点根目录访问（两种命令都写 `.output`，后执行的会覆盖前一种产物，产物与访问说明见 [`templates/nuxt/AGENTS.md`](../templates/nuxt/AGENTS.md) 的「项目定位」）。SPA 模板执行 `pnpm build`（内含类型检查），产物为 `dist/`，交给任意静态托管，本地预览执行 `pnpm preview`。
7. **静态首屏与接管**（Nuxt 模板的 SSG 产物）：不运行 Nuxt 服务，用静态服务器托管 `.output/public/`，先看原始 HTML：应有页面标题、关键正文、样式链接与 `data-o-theme="e.light"`；再用浏览器打开同一地址：主题初始化与切换正常、不同视口布局正常、导航等客户端专属部分接管后出现、控制台无错误与 hydration 警告。关键正文不能靠隐藏整页或删除内容通过验证。

若 `<html>` 上没有 `data-o-theme` 属性，说明主题插件未注册——检查 `createTheme` 是否在 `src/main.ts` 中 `app.use`（SPA）或 `app/plugins/theme.ts` 是否存在（Nuxt）。

---

## 下一步

- 主题系统怎么集成 → [theme-system.md](theme-system.md)
- SCSS mixin / 栅格容器怎么用 → [styles-infrastructure.md](styles-infrastructure.md)
- 运行时响应式检测 → 本页「`useScreen()` 运行时响应式检测」章节
- 目录结构怎么组织 → [project-layout.md](project-layout.md)
- code review 检视 OpenDesign 用法 → [conventions.md](conventions.md)
