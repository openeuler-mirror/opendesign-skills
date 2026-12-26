# Changelog

本文件记录 `opendesign-application` skill 的变更，供使用者判断是否需要重新安装。`SKILL.md` frontmatter 的 `last_update` 字段与本文件中最新条目日期对应。

分类：新增 / 更新 / 修正 / 移除 / ⚠️ 破坏性（破坏性表示按旧版 skill 已生成的产物失效或违规，需复核）。

---

## 2026-12-26

### 新增

- theme-system.md 新增「自建品牌主题接入」节（第 7 节，原「常见坑」顺延为第 8 节）：自建两档主题 CSS 顶替官方主题 CSS 的引入位置（顺序红线不变、响应式与字体继续引上游）、`createTheme` 取值对齐自建值、同步点对照社区切换清单；常见坑表补「裸 light/dark 与漏带 -raw 两条」一行。token 源侧完整链路指针指向 opendesign-tokens skill 的自定义品牌主题参考（tokens-custom.md）。SKILL.md 起手式、触发场景与 description 同批补自建品牌主题入口。

## 2026-12-22

### 更新
- 补 Nuxt 模板的静态站点与首屏接管说明（`SKILL.md` 新增节）：组件显式导入与自动导入边界、样式引入顺序与产物、SSR 默认主题 `e.light` 与客户端 `createTheme` 读取 cookie / 系统偏好、浏览器专属逻辑与 `useScreen()` / `<ClientOnly>`、响应式 CSS 与 JS 分工、首屏接管验收（原始 HTML + 浏览器）。
- 修正模板与文档中「主题每次刷新回到 light」的表述：SSR HTML 固定 `data-o-theme="e.light"`，客户端初始化无 cookie 时跟随系统 `prefers-color-scheme`，可能切到 `e.dark`；主题切换只改属性与 token，不得隐藏正文（`templates/nuxt/AGENTS.md`、`theme-system.md`）。
- `templates/nuxt/AGENTS.md` 补常用命令（`pnpm dev` / `pnpm gen:icon` / `pnpm build` / `pnpm generate` / `pnpm preview`）、两种构建覆盖 `.output` 的提醒与首屏/接管说明；明确 OpenDesign 组件与 `#icons` 图标需显式 import，Nuxt 自动导入只覆盖 `app/components/` 项目组件。
- 修复模板主题 cookie 域配置：`createTheme` 的 `cookieDomain` 由空串改为当前站点主机名（`window.location.hostname`，SPA 直接取，Nuxt 加 `typeof window` 守卫），消除控制台告警并使主题选择刷新后保持；`theme-system.md`、`getting-started.md` 与 `templates/nuxt/AGENTS.md` 同步说明 `cookieDomain` 不能传空串。
- 修复 Nuxt 模板主题初始化被 hydration 覆盖：`app.vue` 的 `useHead` 仅在 `import.meta.server` 时输出 `data-o-theme="e.light"`，客户端交给 `createTheme` 按 cookie/系统偏好接管；`SKILL.md`、`theme-system.md` 与 `templates/nuxt/AGENTS.md` 同步说明并补常见坑。
- `getting-started.md` 验证步骤补静态首屏与浏览器接管检查；`conventions.md` 1.6 图标规范对齐模板实际路径与 `#icons` 别名，并说明 gen:icon 适用于使用与不使用 OpenDesign 组件库的项目；Code Review 清单新增「静态首屏与客户端接管」一节。
- `project-layout.md` 全静态部署命令统一写 `pnpm generate`。
- 补齐 Nuxt 模板缺失的 `pnpm-lock.yaml`，与 `package.json` 同步（`pnpm install --frozen-lockfile` 校验通过）。
- 两套模板的 AGENTS.md 补首次安装说明：pnpm 11 默认不执行依赖构建脚本，干净安装遇 `ERR_PNPM_IGNORED_BUILDS` 时核对报错列出的依赖，确认可信后用 `pnpm approve-builds` 批准并重装，不无条件全批。
- `SKILL.md` frontmatter `last_update` → 2026-12-22。

### 修正
- 起手式与 getting-started「生产构建」步骤把 Nuxt 的 SSR/SSG 命令当成两套模板的通用步骤——现明确「SSR/SSG 二选一」仅适用 Nuxt 模板；SPA 模板独立给出构建说明（`pnpm build` 产 `dist/`、`pnpm preview` 预览），「静态首屏与接管」验证步骤标注为 Nuxt SSG 产物专属；起手式第 4 步只保留构建方式选择与章节指引，命令产物细节收敛到「Nuxt 模板的静态站点与首屏接管」节。
- 主题初始化时序两侧口径矛盾——统一为：`createTheme` 在 Nuxt 插件初始化阶段（hydration 前）读 cookie / 系统偏好，服务端输出的 `e.light` 与客户端首帧可能不同步属已知边界，模板用 `import.meta.server` 输出避免客户端 `useHead` 覆盖（`SKILL.md`、`theme-system.md`、`templates/nuxt/AGENTS.md`）。
- 响应式硬规则「`useScreen()` 条件渲染必须 `<ClientOnly>`」与模板自身 `AppHeader` 的 `isMounted` 分支矛盾——现区分两形态：关键内容用 `<ClientOnly>`＋可读 `#fallback`，非关键、允许挂载后才出现的部分可用 `isMounted` 分支，模板 `AppHeader` 为合法示范（`SKILL.md`、`conventions.md`、`getting-started.md`、`styles-infrastructure.md`、`templates/nuxt/AGENTS.md`）。

---

## 2026-12-21

### 更新
- Nuxt 脚手架声明下限由 `nuxt ^4.4.8` 升到 `^4.7.1`（对齐当时 npm `latest` 稳定版 4.7.1）；`nuxt.config.ts` 增加 Nitro `externals.traceAlias` 适配：element-plus 把 `@popperjs/core` 声明为 `@sxzz/popperjs-es` 的 npm 别名，Nitro 产物按真实包名输出，不补别名链接时生产 SSR 服务解析失败返回 500。
- 补全 Nuxt 脚手架的 SSR / SSG 双构建说明：`pnpm build` 产物 `.output/server/index.mjs` 由 Node 启动，`pnpm generate` 产物 `.output/public/` 交静态托管；模板 AGENTS.md「项目定位」、本 skill 起手式、getting-started.md 验证步骤与 project-layout.md 选型表同步说明，并注明 Node 要求（`^22.22.3 || ^24.15.0 || >=26.0.0`）。
- `SKILL.md` frontmatter `last_update` → 2026-12-21。

---

## 2026-11-28

### 修正
- 「与同级 skill 的边界」路由表中 opendesign-design 一行的查项由「Pixso 设计稿生产规范」修正为「HTML 页面生产规范」——该 skill 当前定位是生成符合 OpenDesign 规范的 HTML 页面（`--o-*` Token、可转译 Vue SFC），旧表述会让读者误以为其交付物是 Pixso 设计稿。
- `SKILL.md` frontmatter `last_update` → 2026-11-28。

---

## 2026-11-27

### 更新
- 补交叉引用：「与同级 skill 的边界」路由表补一行——站点级组件与组合式函数（项目已使用 `@opendesign-plus/*`，或需整站导航 / 页脚 / Cookie 提示）→ [`../opendesign-plus/SKILL.md`](../opendesign-plus/SKILL.md)；frontmatter 描述的边界路由清单同步补「站点级组件（→ opendesign-plus）」。脚手架已内置集成 opendesign-plus，但 skill 间不重复其组件 API。

### 修正
- 主题相关文档与 2026-08-10 模板迁移（提交 6fb7f3f）对齐：SKILL.md 红线与 Code Review 速查、theme-system.md、getting-started.md、project-layout.md、styles-infrastructure.md、conventions.md 中残留的旧方案表述——Pinia 主题 store（`useThemeStore` / `setMode` / writable computed `isDark` / `storeToRefs` 解构）、ThemeToggle 组件（OSwitch）、`OPENDESIGN_COMMUNITY` 常量、四步样式引入——全部更新为模板现行口径：`createTheme` 插件注册（SPA 在 `main.ts`、Nuxt 在 `plugins/theme.ts` 全栈插件）+ `useTheme()`（`theme` / `isLight` / `isDark` / `setTheme` / `toggleTheme`）、`app.vue` 的 `useHead` 设 SSR 默认 `data-o-theme="e.light"`、`OHeaderTheme` 开关、`OPlusConfigProvider` `:theme` 接线、五步样式引入（补 `@opendesign-plus/components/styles`）。
- theme-system.md 全文改写为 `createTheme` + `useTheme()` 新方案（含 SSR 守卫机制、初始化行为、常见坑）；文档 API 描述以模板所钉版本为基线：`@opendesign-plus/components@0.0.1-rc.62` + `@opendesign-plus/composables@0.0.1-rc.10`。
- project-layout.md 目录树同步模板实际文件：移除 `stores/theme.ts` 与 `components/ThemeToggle.vue`，补 `data/nav.ts`、`data/footer.ts`、`plugins/theme.ts`、`plugins/opendesign-plus.ts`、`router/index.ts`、About 页、Logo PNG 资源；差异对照表与迁移表同步主题插件注册差异。
- conventions.md（3 处）与 styles-infrastructure.md（1 处）的跨 skill 相对链接层级修正：`../opendesign-*/` 改为 `../../opendesign-*/`——references/ 下的页面需上两级才到 `skills/`，原写法解析到本 skill 目录内不存在的路径，点击即断链。

---

## 2026-08-10

### 新增
- 两套脚手架均集成 `@opendesign-plus/components` 和 `@opendesign-plus/composables`，Header 和 Footer 一比一还原 openEuler 官网设计。
- Header：使用 `OHeader` / `OHeaderMobile` 组件（固定定位 + Mega Menu 下拉面板 + 响应式切换），`OHeaderTheme` 提供主题开关 UI，导航数据在 `data/nav.ts` 中配置。
- Footer：使用 `OFooter` 组件（深色背景 + 快速导航列 + 友情链接 + Logo/邮箱 + 法律链接/版权），数据在 `data/footer.ts` 中配置。
- 主题管理从 Pinia store 迁移至 `@opendesign-plus/composables` 的 `createTheme` 插件——SPA 在 `main.ts` 注册、Nuxt 通过 `plugins/theme.ts` 全栈插件注册（`createTheme` 内部已做 SSR 守卫，SSR 时仅提供 inject 符号，客户端接管 DOM）。Nuxt SSR 由 `app.vue` 的 `useHead` 设置默认 `data-o-theme="e.light"`。
- SPA 模板新增 Vue Router 多页面路由：`src/router/index.ts`（`createWebHistory` + 懒加载），`App.vue` 改用 `<RouterView />`，`main.ts` 注册 router 插件。新增 `pages/AboutPage.vue`。
- Nuxt 模板新增 `app/pages/about.vue`，利用已有文件路由机制自动生成 `/about` 路由。
- 两套模板新增 `data/nav.ts`（OHeader 导航数据）和 `data/footer.ts`（OFooter 页脚数据）。
- 两套模板将 Logo 资源由 SVG 替换为 PNG（`assets/logo.png` + `assets/logo-dark.png`），Header Logo 跟随主题切换。

### 移除
- 移除 `stores/theme.ts`（Pinia 主题 store）和 `components/ThemeToggle.vue`（OSwitch 主题开关），由 `createTheme` + `OHeaderTheme` 替代。

### ⚠️ 破坏性
- 主题管理 API 变更：`useThemeStore()` → `useTheme()`（来自 `@opendesign-plus/composables`）；store 暴露的 `theme` / `mode` / `isDark` / `setMode` 被移除，替换为 composable 暴露的 `theme`（ref）/ `isLight`（computed）/ `isDark`（computed）/ `setTheme(theme)` / `toggleTheme()`。已使用旧 API 的业务代码需迁移。
- 新增依赖：`@opendesign-plus/components`、`@opendesign-plus/composables`、`js-cookie`、`vue-router`（两套模板均新增）。

### 修正
- Nuxt 主题插件从 `plugins/theme.client.ts`（仅客户端）改为 `plugins/theme.ts`（SSR + 客户端），修复 SSR 渲染时 `useTheme()` 的 inject 符号（`isLight`、`isDark`、`setTheme`、`toggleTheme`）未找到的警告。`createTheme` 内部已做 `typeof window !== 'undefined'` 守卫，SSR 时仅 `provide` 符号、不执行 DOM 操作。
- 两套模板注册 `v-analytics` 埋点指令（no-op 实现）——Nuxt 在 `app/plugins/opendesign-plus.ts` 注册、SPA 在 `src/main.ts` 通过 `app.directive` 注册，修复 `OHeader` 内部 `resolveDirective("analytics")` 报「Failed to resolve directive: analytics」警告。实际项目可在该指令的 `mounted` 钩子中接入真实埋点逻辑。
- Nuxt 模板的 `app/app.vue` 与 SPA 模板的 `src/App.vue` 均使用 `OPlusConfigProvider` 包裹根组件，并向其 `:theme` 传入 `useTheme()` 的当前主题，修复 `OHeader` 内部 `HeaderContent` 报「injection "Symbol(provide-config-provider)" not found」警告。

---

## 2026-07-31

### 更新
- Token 优先规则（conventions.md §1.2）补充写完样式后用 Token CLI `scan --strict` 验证 token 存在性的要求。
- Code Review 检查清单（§3.3）新增「Token 存在性」检视项——所有 `var(--o-*)` 须通过 CLI `scan --strict`，零 invalid。
- 自动化检视提示（§5）新增 Token CLI `scan`/`check` 命令段，与正则初筛互补——正则抓模式违规，CLI 抓拼写错误和捏造 token。

---

## 2026-07-08

### 更新
- 主题系统集成简化为默认 light 模式——移除防闪烁（FOUC）机制（SPA `index.html` 内联脚本 + Nuxt `useHead` script 注入）、移除持久化（SPA `useStorage`/localStorage + Nuxt `useCookie`）、移除系统暗色偏好检测（`usePreferredDark` + Nuxt `plugins/theme.client.ts`），store API 精简为 `theme` / `mode` / `isDark` / `setMode`（移除 `hasUserChoice` / `setSystemMode`），DOM 同步改为 Nuxt `useHead` htmlAttrs 直传 ref / SPA `watchEffect` + `setAttribute`，社区切换同步点从 Nuxt 3 处 / SPA 4 处减至各 2 处（token CSS + store 常量）。若业务需要持久化主题偏好，可自行接入 localStorage（SPA）或 cookie（Nuxt）。
- font.scss 字体 mixin 移除 `$only-var-prefix` 前缀参数模式，改为固定 `--font-size` / `--line-height` + `@include text` 成对输出；单独引用字号/行高改用 `var(--o-r-font_size-*)` / `var(--o-r-line_height-*)` 响应式变量。
- SCSS 编译依赖从 `sass` 改为 `sass-embedded`；Nuxt 入口补充 `#icons` 别名、SCSS `additionalData` 全局注入、`@vueuse/core` optimizeDeps；SPA 入口增加逐行注释与 `initRound` 圆角风格示例。
- 约定强化——Code Review 检查清单新增行高配对、字重 token、动画时间/缓动 token、组件样式定制途径、表单宽度、mixin vs useScreen 分工、gen:icon 产物目录检视项，违规示例新增 4.7–4.12 共 6 条，自动化扫描正则新增 4 条。
- Token 优先规则细化——响应式 token（`--o-r-*`）优先，静态 token 仅用于固定布局；图标导入路径改为「按项目约定路径」；表单宽度规则从硬性约束调整为建议做法。

---

## 2026-07-07

### 新增
- 工程化落地指南（`skills/opendesign-application/`），含 5 份 reference——`getting-started.md`（依赖安装、入口文件、样式引入顺序、`useScreen()`）、`theme-system.md`（Pinia store writable computed `isDark` + `storeToRefs` 解构、防闪烁、SSR hydration、社区切换、ThemeToggle 基于 OSwitch + OIconSun/OIconMoon + `:checked-value="false" :unchecked-value="true"`）、`styles-infrastructure.md`（SCSS mixin 三套含 hover/hoverable、全局注入、栅格容器、AppSection 楼层组件）、`project-layout.md`（目录结构、Nuxt vs SPA 差异对照、选型建议）、`conventions.md`（硬规则、应用层约定、Code Review 检查清单）。另含两套可运行脚手架（`templates/nuxt` Nuxt 4 SSR + `templates/vue-spa` Vite SPA），每套附带项目级 `AGENTS.md`。

---

> 本 CHANGELOG 自 2026-07-25 起从仓库根目录迁移至各 skill 目录。更早的变更详见 `git log`。
