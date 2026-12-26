---
name: opendesign-application
description: OpenDesign 工程化落地指南。当开发者要新建或改造项目采用 @opensig/opendesign 设计系统、集成主题系统（createTheme 插件 + useTheme composable + SSR/SPA 差异 + 社区切换 + 自建品牌主题接入）、搭建全局样式基础设施（SCSS mixin 全局注入 + 栅格容器 + 楼层结构）、对比 Nuxt vs Vite SPA 工程形态、或在 code review 时检视 OpenDesign 是否被正确使用（:deep 禁令、token 优先、组件优先）时使用此 skill。提供两套可运行脚手架（templates/nuxt、templates/vue-spa）与工程化专题参考。不重复组件 API（→ opendesign-components）、token 表（→ opendesign-tokens）、站点级组件（→ opendesign-plus）、设计稿生产（→ opendesign-design）、设计师侧代码直出（→ opendesign-codegen）、CLI 命令（→ opendesign-scripts）。
last_update: 2026-12-26
---

# OpenDesign 工程化落地指南

本 skill 解决"如何把 OpenDesign 设计系统正确集成进一个工程项目"的问题——面向**新建项目或改造现有项目采用 OpenDesign** 的开发者，覆盖脚手架、主题系统集成、全局样式基础设施、目录组织、编码约定与 code review 检视。

提供两套**可直接 clone 运行**的脚手架（`templates/`）：

| 脚手架 | 路径 | 形态 | 适用场景 |
|--------|------|------|---------|
| Nuxt 4 SSR / SSG | [`templates/nuxt`](templates/nuxt) | 服务端渲染 + 静态生成 | 官网、内容站、需要 SEO 的场景 |
| Vite + Vue 3 SPA | [`templates/vue-spa`](templates/vue-spa) | 单页应用 | 后台管理、工具站、不需 SSR 的应用 |

两套脚手架均已完成：OpenDesign 主题初始化（`createTheme` 插件 + `OHeaderTheme` 开关）、@opendesign-plus 站点级 Header/Footer、SCSS mixin 全局注入、响应式栅格容器、**AppSection 楼层组件**（统一消费设计令牌承担楼层级宽度/间距/标题排版规范）、全 token 驱动样式。每套脚手架根目录包含 **`AGENTS.md`**——为 AI 编码工具（及不熟悉代码的设计师）提供架构约束、组件拆分规范、公共抽象模式与最佳实践指导，确保即使不具备前端工程背景也能按规范产出合规代码。

---

## 脚手架内 AGENTS.md

两套脚手架各自根目录下的 `AGENTS.md` 是面向**在脚手架项目中工作的 AI 工具与设计师**的操作指导（第一层），与本 `SKILL.md`（第二层：工程化集成参考）互补：

| 文件 | 面向 | 核心内容 |
|------|------|---------|
| [`templates/vue-spa/AGENTS.md`](templates/vue-spa/AGENTS.md) | Vite SPA 项目中的 AI 工具 / 设计师 | 架构红线、目录约定、组件拆分时机与原则、公共抽象模板（composable / store / mixin）、楼层式组装模式、样式硬规则速查、常见反模式、基础设施文件清单 |
| [`templates/nuxt/AGENTS.md`](templates/nuxt/AGENTS.md) | Nuxt SSR / SSG 项目中的 AI 工具 / 设计师 | 同上 + **SSR 安全守卫**（hydration 不匹配防范、`<ClientOnly>` 使用规范、`import.meta.client` 守卫）、SSR / SSG 双构建命令与首屏接管、Nuxt 自动导入规则、Plugin 分类规范、数据获取 composables |

---

## 与同级 skill 的边界

本 skill 只讲**工程化集成**，不重复具体的设计系统内容：

| 你要查什么 | 去哪个 skill |
|-----------|-------------|
| 组件 Props / Events / Slots / Expose | [`../opendesign-components/SKILL.md`](../opendesign-components/SKILL.md) |
| 颜色 / 间距 / 字号 / 圆角等 token 变量名 | [`../opendesign-tokens/SKILL.md`](../opendesign-tokens/SKILL.md) |
| HTML 页面生产规范 | [`../opendesign-design/SKILL.md`](../opendesign-design/SKILL.md) |
| 设计师侧从设计意图直出 Vue SFC | [`../opendesign-codegen/SKILL.md`](../opendesign-codegen/SKILL.md) |
| `gen:icon` / `build:style` 等 CLI 命令 | [`../opendesign-scripts/SKILL.md`](../opendesign-scripts/SKILL.md) |
| 站点级组件与组合式函数（项目已使用 `@opendesign-plus/*`，或需整站导航 / 页脚 / Cookie 提示） | [`../opendesign-plus/SKILL.md`](../opendesign-plus/SKILL.md) |
| **工程化集成、主题系统、样式基础设施、code review** | **本 skill** |

---

## 触发场景

- 新建项目要采用 OpenDesign，不知如何起手
- 现有项目要接入 OpenDesign 主题系统（createTheme 插件 + 社区切换）
- 六套官方主题都不符合品牌取值，要自建品牌主题 token（fork 官方 token 源生成自有前缀主题）
- SCSS mixin 怎么全局注入、栅格容器怎么用
- Nuxt SSR 与 Vite SPA 在 OpenDesign 集成上有什么差异
- **code review 时检视 OpenDesign 是否被正确使用**（:deep 禁令、token 优先、组件优先、样式引入顺序）

---

## 工程化总纲

### 红线（违反即视为集成失败）

1. **样式引入顺序不可调换**：Token CSS → 鸿蒙字体 → 组件库样式 → `@opendesign-plus/components/styles` → 项目全局样式。Token 必须先于组件样式，否则组件拿不到 CSS 变量。
2. **禁止 `:deep()` 修改 OpenDesign 组件内部样式**。组件内部宽度等全局规则放 `global.scss` 的渲染类（如 `.o-form .o-input`），scoped 样式只管组件自身的 layout。
3. **颜色 / 间距 / 字号一律 `var(--o-*)`**，禁止硬编码 hex / px。语义色用 `--o-color-*`，严禁直接用色板变量（`--o-kleinblue-*` / `--o-grey-*` 等）。
4. **优先使用 OpenDesign 组件**，凡组件库已提供的能力必须用组件 props / slots / events 实现，不自造原生替代。
5. **主题由 `<html data-o-theme="社区.模式">` 驱动**，业务代码不直接操作 CSS 变量或该属性切换主题，统一走 `createTheme` 插件注册的 `useTheme()`（`setTheme` / `toggleTheme`）。

### 起手式

1. 选定社区主题（`e` / `a` / `k` / `m` / `g` / `u`）——见 [`../opendesign-tokens/SKILL.md`](../opendesign-tokens/SKILL.md) 的六社区说明；六套官方主题都不符合品牌取值时走自建品牌主题（见 [theme-system 第 7 节](references/theme-system.md)与 opendesign-tokens skill 的自定义品牌主题参考）
2. 确认项目选用 OpenDesign 后，clone 对应脚手架（Nuxt 或 Vite SPA）作为起点
3. 把 token CSS 引入与 `createTheme` 的 `attributeLightValue` / `attributeDarkValue` 换成你选的社区取值（Nuxt 另含 `app.vue` 的 `useHead` 默认 `data-o-theme` 值，同步点清单见 theme-system.md）
4. 按部署目标确认构建方式：Nuxt 模板在 SSR 与 SSG 之间二选一，命令、产物与访问方式见下方「Nuxt 模板的静态站点与首屏接管」；SPA 模板执行 `pnpm build` 产出静态 `dist/`，交给任意静态托管，本地预览用 `pnpm preview`
5. 按需读取下方 references 完成定制

### Nuxt 模板的静态站点与首屏接管

以下指引只在项目选用 OpenDesign 时适用；不使用 OpenDesign 的网站按自己的技术栈和组件库，不需要本模板、组件或主题。

Nuxt 模板用一套代码支持 SSR 与 SSG 两种构建：

- SSR：`pnpm build`，产物为 `.output/server/index.mjs` 与 `.output/public/`，在有 Node 运行时的服务器用 `node .output/server/index.mjs` 启动（可用 `PORT` / `HOST` 指定监听地址）。
- SSG：`pnpm generate`，产物为 `.output/public/`（预渲染 HTML 与 `_nuxt/` 静态资源），把该目录交给静态托管。
- 两种命令都写 `.output`，后执行的会覆盖前一种产物；需要同时保留两种形态时分开构建与发布。SSG 按路由生成 `index.html`（如 `about/index.html`），静态托管需开启目录索引或把无尾斜杠路径重写过去，访问不存在的路径返回真正的 404（产物含 `404.html`），不要把未知路径回退成返回 200 的首页。

首屏从构建产物到浏览器接管要一起看这几层：

| 层面 | 模板做法 | 对静态首屏的影响 |
| --- | --- | --- |
| 组件引入 | OpenDesign 组件从 `@opensig/opendesign`、`@opendesign-plus/components` 显式导入；`app/components/` 下的项目组件由 Nuxt 自动导入；自定义图标从 `#icons` 别名导入 | 服务端渲染与静态生成时组件直接输出 HTML，正文不依赖客户端加载后才出现 |
| 样式 | `nuxt.config.ts` 的 `css` 按 Reset → Token → 鸿蒙字体 → OpenDesign 组件样式 → `@opendesign-plus` 组件样式 → 项目全局样式排列，构建时打包进 `_nuxt/*.css` 并由页面 HTML 引用 | 原始 HTML 已带样式链接，首屏不靠客户端注入样式；引入顺序不可调换 |
| 主题默认值 | `app.vue` 的 `useHead` 只在服务端输出 `data-o-theme="e.light"`（SSR / SSG HTML 固定该值）；客户端 `plugins/theme.ts` 的 `createTheme` 在 Nuxt 插件初始化阶段（hydration 前）读取 cookie，没有 cookie 跟随系统 `prefers-color-scheme`，把属性设为 `e.light` / `e.dark`；切换走 `useTheme()` 与 `OHeaderTheme` | 原始 HTML 的主题属性确定；客户端不再用 `useHead` 写 `data-o-theme`，避免 hydration 时把 `createTheme` 接管的主题重置回 `e.light`。服务端输出的 `e.light` 与客户端首帧可能不同步（首次访问且系统偏好深色时，浏览器接管后从浅色切到深色），这是已知边界——不要靠隐藏整页或正文避免切换，主题只改属性与 token |
| 浏览器专属逻辑 | `window` / `document` / `matchMedia` / `localStorage` 只在 `onMounted` 或 `import.meta.client` 之后访问；`useScreen()` 依赖窗口尺寸，服务端按默认桌面值渲染 | 构建不报 `window is not defined`，也不会因服务端与客户端默认值不同触发 hydration 警告。模板的 `AppHeader` 在 `onMounted` 后按断点选择 `OHeader` / `OHeaderMobile`（非关键导航挂载后渲染的合法形态，见下行），静态 HTML 里没有导航栏，客户端接管后出现；主内容不依赖导航栏，关键正文必须留在原始 HTML 中 |
| 响应式布局 | CSS 层用响应式 token 与 `@include respond` / `@include hover`；只有 DOM 结构确实不同才用 `useScreen()` + `v-if` | CSS 层的断点、字号、间距在静态 HTML 加 CSS 时已生效；关键内容的 `useScreen()` 条件渲染放在 `<ClientOnly>` 内，`#fallback` 写与默认桌面一致的可读内容，不能留空或把整页包进 `<ClientOnly>`；非关键、允许客户端接管后才出现的部分（如模板 `AppHeader` 的导航栏）可用 `isMounted` 分支挂载后渲染，不必 `<ClientOnly>` |
| 首屏接管 | 静态 HTML 输出预渲染正文、标题、样式与脚本链接；浏览器接管时在 Nuxt 插件初始化阶段（hydration 前）注册主题插件，随后挂载客户端专属部分（如导航栏、默认 `renderOnServer: false` 的 gen:icon 图标） | 验证同时看两侧：原始 HTML 有标题、关键正文与样式链接；浏览器里主题初始化与切换正常、不同视口布局与首屏接管正常、控制台无错误与 hydration 警告。关键图标需要出现在原始 HTML 时，在 `icons/icon.config.ts` 设 `renderOnServer: true` |

模板命令：`pnpm install`、`pnpm dev`、`pnpm gen:icon`、`pnpm build`、`pnpm generate`、`pnpm preview`。模板资源：`icons/svgs/` 放源 SVG，`pnpm gen:icon` 生成到 `app/icon-components/`（已在 `.gitignore`，通过 `#icons` 导入）；`app/assets/` 放经构建处理的图片与样式；页面在 `app/pages/`。更细的项目约定见 [`templates/nuxt/AGENTS.md`](templates/nuxt/AGENTS.md)。

---

## 参考文件索引

| 主题 | 文件 | 内容 |
|------|------|------|
| 脚手架指导 | [templates/vue-spa/AGENTS.md](templates/vue-spa/AGENTS.md) | Vite SPA 架构约束、组件拆分、公共抽象、最佳实践、反模式（面向 AI 工具 / 设计师） |
| 脚手架指导 | [templates/nuxt/AGENTS.md](templates/nuxt/AGENTS.md) | Nuxt SSR / SSG 同上 + SSR 安全守卫、`<ClientOnly>`、首屏接管、自动导入、Plugin、数据获取 |
| 起手 | [references/getting-started.md](references/getting-started.md) | 依赖安装、入口文件、样式引入顺序、`initRound`、`useScreen()`、最小可运行示例 |
| 主题系统 | [references/theme-system.md](references/theme-system.md) | `createTheme` 插件注册（SPA main.ts / Nuxt plugins/theme.ts）、`useTheme()`、SSR 守卫与 `useHead` 默认值、社区切换、`OHeaderTheme` 开关 |
| 样式基础设施 | [references/styles-infrastructure.md](references/styles-infrastructure.md) | SCSS mixin 三套（含 `hover`）、全局注入、`useScreen()` 运行时检测、global.scss、栅格容器、AppSection 楼层组件 |
| 项目布局 | [references/project-layout.md](references/project-layout.md) | 目录结构、Nuxt vs Vite SPA 差异对照、选型建议 |
| 编码约定 | [references/conventions.md](references/conventions.md) | 硬规则、应用层约定、**Code Review 检查清单**、违规修正 |

---

## Code Review 速查（OpenDesign 相关检视项）

> 完整清单见 [references/conventions.md](references/conventions.md) 的「Code Review 检查清单」章节。

| 检视项 | 合规 | 违规信号 |
|--------|------|---------|
| 样式引入顺序 | Token → 字体 → 组件样式 → @opendesign-plus 组件样式 → 全局样式 | 组件样式在 Token 之前 |
| `:deep` 使用 | scoped 样式中无 `:deep(.o-*)`；组件样式定制走 CSS 变量 / slot / props | 出现 `:deep(.o-input)` 等 |
| 颜色值 | `var(--o-color-*)` 语义 token | 硬编码 `#fff` / `var(--o-grey-14)` 色板 |
| 间距 / 字号 / 行高 | `var(--o-gap-*)` / 字号+行高成对（`@include h*` 或 `var(--o-r-font_size-*)` + `var(--o-r-line_height-*)`）；刻意只用一项须注释 | 硬编码 `16px` / 只写字号漏行高无注释 |
| 字重 / 动画 | `var(--o-font_weight-*)` / `var(--o-duration-*)` + `var(--o-easing-*)` | 硬编码 `600` / `300ms` / `cubic-bezier(...)` |
| 组件优先 | `<OButton>` / `<OInput>` 等真实组件 | 原生 `<button>` / `<select>` 替代 |
| 表单控件宽度 | `global.scss` 渲染类引用 OForm 导出的宽度变量（参考脚手架模板） | 组件 scoped 内 `:deep` 修改控件宽度；硬编码 `width: 200px` |
| 主题切换 | 走 `useTheme()` 的 `setTheme` / `toggleTheme`（`createTheme` 插件维护 DOM 与 cookie） | 直接 `document.setAttribute` 操作 |
| 内联样式 | 无 `style="..."`（动态值除外） | 大量内联 style |
| hover 交互 | `@include hover`（安全 hover）/ `@include hoverable` | 裸 `:hover` 或裸 `@media (hover: hover)` |
| 响应式检测 | `useScreen()` composable；关键内容条件渲染包 `<ClientOnly>`（Nuxt），非关键、允许挂载后才出现的部分可用 `isMounted` 分支（模板 `AppHeader` 形态） | 裸 `window.matchMedia`；关键内容缺少 `<ClientOnly>` 或 `#fallback` 不可读 |
| mixin vs useScreen | CSS 样式变化走 mixin；DOM 结构不同才用 useScreen + v-if | 纯样式变化却用 useScreen + :style/:class |
| 图标使用 | gen:icon 产物组件（`#icons` 别名导入） | 内联 `<svg>` 标签替代 |
