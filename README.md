# OpenDesign Skills

OpenDesign 生态的 AI Skill 集合，为 AI 编码工具提供 OpenDesign 组件库、构建工具、设计令牌和前端开发规范的完整知识。

---

## 安装

使用 [`skills` CLI](https://skills.sh/) 一键安装到你的 AI 编码工具：

```bash
# 安装全部 skill（推荐）
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --all

# 安装单个 skill
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --skill opendesign-application
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --skill opendesign-components
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --skill opendesign-scripts
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --skill opendesign-tokens
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --skill opendesign-design
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --skill opendesign-codegen
pnpx skills add https://atomgit.com/openeuler/opendesign-skills.git --skill opendesign-plus
```

> opendesign-application 指导工程化集成与脚手架起手；opendesign-components / scripts / tokens 生产 Vue 代码；opendesign-design 生产 HTML 设计原型；opendesign-codegen 让 AI 从设计意图直出合规的 Vue+OpenDesign 代码（面向设计师）；opendesign-plus 覆盖承担整站框架的站点级组件（站点导航 / 页脚 / Cookie 合规提示）与配套组合式函数，含单文件 HTML 直接渲染的加载清单。各 skill 互补，可按需安装。

安装后，skill 会自动注入到支持的 AI 编码工具。

### 团队成员拉取后恢复安装

pnpx skills experimental_install

---

## Skill 总览

| Skill | 包名 | 覆盖范围 | 入口文件 | 变更记录 |
|-------|------|---------|---------|---------|
| [opendesign-application](#opendesign-application) | `@opensig/opendesign` + `@opensig/opendesign-token` | 工程化落地指南（主题集成 + 样式基础设施 + 脚手架 + Code Review） | [SKILL.md](skills/opendesign-application/SKILL.md) | [CHANGELOG.md](skills/opendesign-application/CHANGELOG.md) |
| [opendesign-components](#opendesign-components) | `@opensig/opendesign` | 52 个 Vue 3 UI 组件 | [SKILL.md](skills/opendesign-components/SKILL.md) | [CHANGELOG.md](skills/opendesign-components/CHANGELOG.md) |
| [opendesign-scripts](#opendesign-scripts) | `@opensig/open-scripts` | 5 个 CLI 构建命令 | [SKILL.md](skills/opendesign-scripts/SKILL.md) | [CHANGELOG.md](skills/opendesign-scripts/CHANGELOG.md) |
| [opendesign-tokens](#opendesign-tokens) | `@opensig/opendesign-token` | 6 套主题的设计令牌体系 + 自定义品牌主题链路 | [SKILL.md](skills/opendesign-tokens/SKILL.md) | [CHANGELOG.md](skills/opendesign-tokens/CHANGELOG.md) |
| [opendesign-design](#opendesign-design) | 无 npm 包 | 27 个组件设计规范 + 8 楼层模板 + 536 变体 + 187 图标 | [SKILL.md](skills/opendesign-design/SKILL.md) | [CHANGELOG.md](skills/opendesign-design/CHANGELOG.md) |
| [opendesign-codegen](#opendesign-codegen) | `@opensig/opendesign` + `@opensig/opendesign-token` | 设计意图直出合规 Vue+OpenDesign 代码（约束 + SFC 模板 + 示例） | [SKILL.md](skills/opendesign-codegen/SKILL.md) | [CHANGELOG.md](skills/opendesign-codegen/CHANGELOG.md) |
| [opendesign-plus](#opendesign-plus) | `@opendesign-plus/components` + `@opendesign-plus/composables` | 10 个站点级组件（站点导航 / 页脚 / Cookie 提示 / 导航工具项 / 全局配置）+ 4 组组合式函数 + 单文件 UMD 加载清单 | [SKILL.md](skills/opendesign-plus/SKILL.md) | [CHANGELOG.md](skills/opendesign-plus/CHANGELOG.md) |

---

## opendesign-application

**用途**：新建或改造项目采用 OpenDesign 设计系统时加载此 skill。覆盖主题集成、全局样式基础设施、工程形态选型与 Code Review 检视。

**适用场景**：
- 新建项目采用 OpenDesign，需要脚手架起手
- 集成主题系统（Pinia store + 社区切换 + ThemeToggle 基于 OSwitch）
- SCSS mixin 全局注入、栅格容器、AppSection 楼层组件
- Nuxt SSR 与 Vite SPA 在 OpenDesign 集成上的差异
- Code Review 时检视 OpenDesign 是否被正确使用

**提供两套可运行脚手架**：

| 脚手架 | 形态 | 适用场景 | 参考 |
|--------|------|---------|------|
| Nuxt 4 SSR / SSG | 服务端渲染 + 静态生成 | 官网、内容站、需要 SEO | [`templates/nuxt`](skills/opendesign-application/templates/nuxt) |
| Vite + Vue 3 SPA | 单页应用 | 后台管理、工具站、不需 SSR | [`templates/vue-spa`](skills/opendesign-application/templates/vue-spa) |

**参考文件**：

| 主题 | 文件 | 内容 |
|------|------|------|
| 起手 | [getting-started.md](skills/opendesign-application/references/getting-started.md) | 依赖安装、入口文件、样式引入顺序、`useScreen()` |
| 主题系统 | [theme-system.md](skills/opendesign-application/references/theme-system.md) | Pinia store、SSR hydration、社区切换、ThemeToggle（OSwitch） |
| 样式基础设施 | [styles-infrastructure.md](skills/opendesign-application/references/styles-infrastructure.md) | SCSS mixin 三套、全局注入、栅格容器、AppSection 楼层组件 |
| 项目布局 | [project-layout.md](skills/opendesign-application/references/project-layout.md) | 目录结构、Nuxt vs SPA 差异对照、选型建议 |
| 编码约定 | [conventions.md](skills/opendesign-application/references/conventions.md) | 硬规则、应用层约定、Code Review 检查清单 |

**与其他 skill 的关系**：
- 不重复组件 API（→ opendesign-components）、token 表（→ opendesign-tokens）、设计稿生产（→ opendesign-design）、设计师侧代码直出（→ opendesign-codegen）、CLI 命令（→ opendesign-scripts）
- 专门解决"如何把 OpenDesign 设计系统正确集成进工程项目"

**目录结构**：
```
skills/opendesign-application/
├── SKILL.md                          # 工程化总纲 + 红线 + 起手式 + 参考文件索引
├── CHANGELOG.md                      # 变更记录
├── references/
│   ├── getting-started.md            # 起手
│   ├── theme-system.md               # 主题系统集成
│   ├── styles-infrastructure.md      # 样式基础设施
│   ├── project-layout.md             # 项目布局
│   └── conventions.md                # 编码约定 + Code Review
└── templates/
    ├── nuxt/                          # Nuxt 4 SSR / SSG 脚手架（含项目级 AGENTS.md）
    └── vue-spa/                       # Vite + Vue 3 SPA 脚手架（含项目级 AGENTS.md）
```

---

## opendesign-components

**用途**：使用 OpenDesign Vue 3 组件库构建页面，或从 Pixso 设计稿识别并匹配组件时加载此 skill。

**适用场景**：
- 使用 OpenDesign 组件搭建 Vue 页面
- 查找组件 API（props / events / slots / expose）
- 获取组件代码示例和最佳实践
- **通过 Pixso MCP 读取设计稿，将图层信息映射到对应组件并生成代码**

**覆盖 52 个组件**（按字母序）：

| 组件 | 说明 | 组件 | 说明 |
|------|------|------|------|
| [Anchor](skills/opendesign-components/references/anchor.usage.md) | 锚点导航 | [Link](skills/opendesign-components/references/link.usage.md) | 链接 |
| [Avatar](skills/opendesign-components/references/avatar.usage.md) | 头像（含 Group） | [Loading](skills/opendesign-components/references/loading.usage.md) | 加载遮罩 |
| [Badge](skills/opendesign-components/references/badge.usage.md) | 徽标 | [Menu](skills/opendesign-components/references/menu.usage.md) | 导航菜单 |
| [Breadcrumb](skills/opendesign-components/references/breadcrumb.usage.md) | 面包屑 | [Message](skills/opendesign-components/references/message.usage.md) | 全局消息 |
| [Button](skills/opendesign-components/references/button.usage.md) | 按钮 | [Pagination](skills/opendesign-components/references/pagination.usage.md) | 分页 |
| [Card](skills/opendesign-components/references/card.usage.md) | 卡片 | [Popover](skills/opendesign-components/references/popover.usage.md) | 气泡卡片 |
| [Carousel](skills/opendesign-components/references/carousel.usage.md) | 轮播 | [Popup](skills/opendesign-components/references/popup.usage.md) | 弹出层 |
| [Cascader](skills/opendesign-components/references/cascader.usage.md) | 级联选择 | [Progress](skills/opendesign-components/references/progress.usage.md) | 进度条 |
| [CascaderV2](skills/opendesign-components/references/cascader-v2.usage.md) | 级联选择器（V2） | [Radio](skills/opendesign-components/references/radio.usage.md) | 单选框（含 Group） |
| [Checkbox](skills/opendesign-components/references/checkbox.usage.md) | 复选框（含 Group） | [Rate](skills/opendesign-components/references/rate.usage.md) | 评分 |
| [Collapse](skills/opendesign-components/references/collapse.usage.md) | 折叠面板 | [Result](skills/opendesign-components/references/result.usage.md) | 结果页 |
| [ConfigProvider](skills/opendesign-components/references/config-provider.usage.md) | 全局配置 | [Scrollbar](skills/opendesign-components/references/scrollbar.usage.md) | 滚动条 |
| [DataTable](skills/opendesign-components/references/data-table.usage.md) | 数据表格 | [Select](skills/opendesign-components/references/select.usage.md) | 下拉选择（含 OptionGroup） |
| [DatePicker](skills/opendesign-components/references/date-picker.usage.md) | 日期选择器 | [Skeleton](skills/opendesign-components/references/skeleton.usage.md) | 骨架屏 |
| [Dialog](skills/opendesign-components/references/dialog.usage.md) | 对话框 | [Slider](skills/opendesign-components/references/slider.usage.md) | 滑块 |
| [Divider](skills/opendesign-components/references/divider.usage.md) | 分割线 | [Step](skills/opendesign-components/references/step.usage.md) | 步骤条 |
| [Dropdown](skills/opendesign-components/references/dropdown.usage.md) | 下拉菜单 | [Switch](skills/opendesign-components/references/switch.usage.md) | 开关 |
| [Figure](skills/opendesign-components/references/figure.usage.md) | 图片 | [Tab](skills/opendesign-components/references/tab.usage.md) | 标签页 |
| [Form](skills/opendesign-components/references/form.usage.md) | 表单（含 FormItem） | [Tag](skills/opendesign-components/references/tag.usage.md) | 标签 |
| [Grid](skills/opendesign-components/references/grid.usage.md) | 栅格布局 | [Textarea](skills/opendesign-components/references/textarea.usage.md) | 文本域 |
| [Icon](skills/opendesign-components/references/icon.usage.md) | 图标 | [TimePicker](skills/opendesign-components/references/time-picker.usage.md) | 时间选择器 |
| [ImageViewer](skills/opendesign-components/references/image-viewer.usage.md) | 图片预览 | [Toast](skills/opendesign-components/references/toast.usage.md) | 轻提示 |
| [Input](skills/opendesign-components/references/input.usage.md) | 输入框 | [Toggle](skills/opendesign-components/references/toggle.usage.md) | 切换按钮 |
| [InputNumber](skills/opendesign-components/references/input-number.usage.md) | 数字输入框 | [Tour](skills/opendesign-components/references/tour.usage.md) | 漫游引导 |
| [IpInput](skills/opendesign-components/references/ip-input.usage.md) | IP 地址输入框 | [Upload](skills/opendesign-components/references/upload.usage.md) | 上传 |
| [Layer](skills/opendesign-components/references/layer.usage.md) | 浮层基础组件 | [VirtualList](skills/opendesign-components/references/virtual-list.usage.md) | 虚拟列表 |

> 跳过：OTable（按规则不生成 skill）

**目录结构**：
```
skills/opendesign-components/
├── SKILL.md                          # 主 skill 文件（含安装指南和组件索引）
├── CHANGELOG.md                      # 变更记录
└── references/
    ├── {component}.visual.md         # 视觉识别（×52）
    ├── {component}.usage.md          # 代码使用（×52）
    ├── {component}.style.md          # 样式定制（×52）
    └── composition-patterns.md        # 组件组合范式（跨组件组合模式）
```

---

## opendesign-scripts

**用途**：使用 `@opensig/open-scripts` CLI 工具进行构建、图标生成、样式编译时加载此 skill。

**适用场景**：
- 配置和执行构建脚本
- 编写图标 / 令牌配置文件
- 了解构建流程和命令依赖关系

**覆盖 5 个命令**：

| 命令 | 说明 | 适用项目 | 参考文档 |
|------|------|---------|---------|
| `gen:icon` | 从 SVG 文件生成 Vue 图标组件 | 组件库 + 业务项目 | [gen-icon.md](skills/opendesign-scripts/references/gen-icon.md) |
| `clean:svg` | 清理和优化 SVG 文件 | 组件库 + 业务项目 | [clean-svg.md](skills/opendesign-scripts/references/clean-svg.md) |
| `build:component` | 构建 Vue 组件库（ESM/CJS/UMD） | 仅组件库开发 | [build-component.md](skills/opendesign-scripts/references/build-component.md) |
| `build:style` | 编译 SCSS 样式为 CSS | 仅组件库开发 | [build-style.md](skills/opendesign-scripts/references/build-style.md) |
| `gen:token` | 从 JSON 生成设计令牌 CSS 变量 | 仅令牌包构建 | [gen-token.md](skills/opendesign-scripts/references/gen-token.md) |

**标准构建流程**：`clean:svg → gen:icon → build:component → build:style`

**目录结构**：
```
skills/opendesign-scripts/
├── SKILL.md                          # 主 skill 文件（含安装指南和命令详解）
├── CHANGELOG.md                      # 变更记录
└── references/
    └── {command}.md                  # 各命令的 skill 文件（×5）
```

---

## opendesign-tokens

**用途**：在代码中使用 `@opensig/opendesign-token` 的 CSS 变量，或通过 Pixso MCP 将设计稿属性值反查为 token 时加载此 skill。

**适用场景**：
- 查找颜色值对应的语义 token 名称
- 获取间距 / 圆角 / 字体的 token
- 了解六套主题（openEuler / Ascend / Kunpeng / Mindspore / openGauss / openUBMC）的差异
- 用 CSS 变量替代硬编码值
- **通过 Pixso MCP 读取设计稿属性（颜色/字号/间距/圆角/布局宽度），映射为对应 CSS Token**

**Token 体系**：
```
基础 Token（调色板）  →  语义 Token（颜色意义）  →  组件级 Token
--o-kleinblue-6      →  --o-color-primary1      →  --btn-color
```

**六套主题**：

| 主题 | 社区 | 品牌色 | 参考文档 |
|------|------|--------|---------|
| `e` | openEuler | Klein Blue | [tokens-openeuler.md](skills/opendesign-tokens/references/tokens-openeuler.md) |
| `a` | Ascend | Ascend 品牌色 | [tokens-ascend.md](skills/opendesign-tokens/references/tokens-ascend.md) |
| `k` | Kunpeng | Kunpeng 品牌色 | [tokens-kunpeng.md](skills/opendesign-tokens/references/tokens-kunpeng.md) |
| `m` | MindSpore | MindSpore 品牌色 | [tokens-mindspore.md](skills/opendesign-tokens/references/tokens-mindspore.md) |
| `g` | openGauss | openGauss 品牌色 | [tokens-opengauss.md](skills/opendesign-tokens/references/tokens-opengauss.md) |
| `u` | openUBMC | openUBMC 品牌色 | [tokens-openubmc.md](skills/opendesign-tokens/references/tokens-openubmc.md) |

通用 token 参考（颜色、间距、圆角等）：[tokens.md](skills/opendesign-tokens/references/tokens.md)

自定义品牌主题（六套官方主题都不符合品牌取值时，fork 官方 token 源 → gen:token 生成自有前缀两档主题，含选择器兼容矩阵与防呆测试）：[tokens-custom.md](skills/opendesign-tokens/references/tokens-custom.md)

**目录结构**：
```
skills/opendesign-tokens/
├── SKILL.md                          # 主 skill 文件（含 token 体系说明）
├── CHANGELOG.md                      # 变更记录
├── scripts/                          # Token CLI（校验 + 反查）
│   ├── bin.mjs                      # 统一入口
│   ├── check-tokens.mjs             # 向后兼容入口
│   ├── lib/                         # 共享模块（包解析/CSS解析/查找/反查/扫描）
│   └── package.json
└── references/
    ├── tokens.md                     # 通用 token 参考
    ├── tokens-openeuler.md           # openEuler 主题 token
    ├── tokens-ascend.md              # Ascend 主题 token
    ├── tokens-kunpeng.md             # Kunpeng 主题 token
    ├── tokens-mindspore.md           # MindSpore 主题 token
    ├── tokens-opengauss.md           # openGauss 主题 token
    └── tokens-openubmc.md            # openUBMC 主题 token
```

---

## opendesign-design

**用途**：生成符合 OpenDesign 设计规范的 HTML 页面（设计原型）。当需要生成 HTML 设计原型（按钮、输入框、卡片、导航等 UI 组件）、应用设计规范（栅格/颜色/字号/间距/圆角）、搭建页面框架时加载此 skill。产出使用 `--o-*` 语义 Token、遵循 opendesign-codegen 工程标准，可直接作为设计原型或进一步转译为 Vue SFC 生产代码。

**适用场景**：
- 生成符合 OpenDesign 规范的按钮、输入框、卡片、导航等 UI 组件与整页 HTML 设计原型
- 应用栅格 / 颜色 / 字号 / 间距 / 圆角等设计规范（PC/MB 双断点变量映射硬约束）
- 按楼层模板搭建页面框架（导航 / Banner / 卡片栅格 / 页脚等 8 个楼层模板）
- 产出物与 opendesign-codegen 共用 `--o-*` Token 体系，可转译为 Vue SFC 生产代码
- 含图标场景直接使用内置 SVG 图标资源

**覆盖范围**：
- **27 个组件设计规范**：OAnchor / OBanner / OBreadcrumb / OButton / OCard / OCarousel / OCheckbox / ODataTable / ODialog / ODivider / ODropdown / OInput / OLink / OLoading / OMenu / OMessage / ONavigation / OPagination / ORadio / OScrollbar / OSearch / OSelect / OStep / OSwitch / OTab / OTag / OToggle
- **8 个楼层模板**：导航 / 导航下拉面板 · 平铺式 / 导航下拉面板 · 分类平铺式 / Banner / 卡片栅格 / 通用楼层卡片模块 / 图文特色 / 页脚
- **536 个 UI 组件变体**的 `componentKey` 索引
- **187 个图标**的 `componentKey` 索引（独立图标库 `kbqInwBrCTGnM0MsPJDgvA`）

**数据资源（运行时拉取，不本地化）**：

栅格 / 响应式断点 / openEuler 主题 token 等上游数据通过 WebFetch 实时从 atomgit 拉取，**不下载到本地副本**：

| 用途 | URL |
|---|---|
| 栅格规范 | `https://raw.atomgit.com/openeuler/opendesign-token/raw/master/packages/opendesign-token/tokens/grid-token.json` |
| 响应式断点 | `https://raw.atomgit.com/openeuler/opendesign-token/raw/master/packages/opendesign-token/tokens/responsive-token.json` |
| openEuler 主题 Token | `https://raw.atomgit.com/openeuler/opendesign-token/raw/master/packages/opendesign-token/tokens/openeuler-token.json` |

**与其他 skill 的关系**：
- 与 `opendesign-components` 互补：本 skill 产出符合设计规范的 HTML 页面原型，components skill 提供生产级 Vue 组件 API
- 与 `opendesign-tokens` 共享 Token 真源（同一 atomgit 上游）；WebFetch 拉取失败时降级用 `opendesign-tokens/references/` 的本地六主题 Token 文件

**目录结构**：
```
skills/opendesign-design/
├── SKILL.md                          # 主 skill 文件（含 HTML 页面生成工作流、变量映射硬约束、图标处理规范）
├── CHANGELOG.md                      # 变更记录
├── README.md                         # 使用说明与目录结构
├── components/                       # 27 个组件设计规范
│   └── {component}.md
├── floors/                           # 8 个楼层模板
│   └── {type}.md
├── global/                           # 全局约束与规范（必加载）
│   ├── hard-constraints.md           # 变量映射硬约束 + 组件组合规则（唯一真源）
│   ├── interaction-rules.md          # 通用交互规范（速查副本）
│   ├── layout-rules.md              # 栅格 / 断点 / 间距速查（速查副本）
│   ├── responsive-design.md          # 多端适配设计规范（流式 / 换版 / 降级判定）
│   ├── component-doc-spec.md         # 组件文档编写规范
│   └── qa-checklist/
│       └── component-html-qa-checklist.md
└── references/                       # 索引、SVG 资源、HTML 示例（纯参考）
    ├── pixso-mcp-adapter/
    │   ├── component-keys.md         # 536 个 UI 组件变体 componentKey 索引
    │   └── icon-keys.md              # 187 个图标 componentKey 索引
    ├── designer-guide.md             # 设计师使用指南
    ├── page-brief-template.md        # 调用填空模板与页面需求单 / 楼层工单格式
    ├── examples/                     # HTML 示例文件
    └── assets/                       # SVG 图标资源（按组件名分子目录）
```

> 不包含本地 `scripts/` 目录 — token / 栅格数据由 SKILL.md 在执行时通过远端 URL 获取。

---

## opendesign-codegen

**用途**：面向**各社区设计师**，让 AI 工具把需求/设计意图**直接做成符合工程规范的 Vue 3 + OpenDesign 代码**时加载此 skill。渲染出来即设计稿，可直接进生产工程——**不经过"先出 HTML 再转代码"的中间步骤**。

**适用场景**：
- 设计师用 AI 一步生成页面/组件，产物即真实 `@opensig/opendesign` 组件 + `--o-` token 的 Vue SFC
- 需要零硬编码、全 Token、`<script setup lang="ts">` + BEM + i18n、可直接进生产
- 覆盖 OpenDesign 六社区主题与 light/dark

**四大约束**：视觉 Token / 组件用法 / 布局与响应式 / 工程落地。**复用而非重复** `opendesign-tokens`（Token 取值）与 `opendesign-components`（组件 API），仅作链接引用。

**核心产物**：
- 合规 Vue SFC 起手模板（真实 O 组件 + `--o-`/`--o-r-` token + scoped SCSS + 响应式 + i18n 占位）
- 设计意图 → OpenDesign 组件选用速查（关键 props/slots + 直出代码片段）
- 生成后五维度自检清单（含「常见违规→修正」速查与 grep 命令）
- 三个示例：两个 `.vue`（楼层 + 卡片栅格、带筛选的列表页）与一个底座最小示例页

**与其他 skill 的关系**：
- 取值看 `opendesign-tokens`，组件 API 看 `opendesign-components`，本 skill 负责把两者 + 工程规范合成「设计意图 → 合规 Vue 代码」的一步直出
- 与 `opendesign-design`（产 HTML 设计原型）互补：本 skill 直出 Vue 生产代码；两者共用 `--o-*` Token 体系，HTML 原型可顺畅转译为 Vue SFC

**目录结构**：
```
skills/opendesign-codegen/
├── SKILL.md                          # 入口：四大约束 + 硬规则 + 工作流
├── CHANGELOG.md                      # 变更记录
└── references/
    ├── starter-page.vue              # 合规 SFC 起手模板
    ├── page-structure.md             # 页面结构推导（需求 → 楼层 → 组件）
    ├── component-cheatsheet.md       # 设计意图 → OpenDesign 组件速查
    ├── engineering-rules.md          # 工程落地约束
    ├── standalone-rendering.md       # 单文件 DEMO：UMD + CDN 渲染 OpenDesign
    ├── standalone-base.html          # 单文件三层底座模板（token / 工具 / 组件）
    ├── checklist.md                  # 生成后自检清单
    └── examples/
        ├── feature-section.vue       # 示例：楼层 + 卡片栅格
        ├── list-filter-page.vue      # 示例：带筛选的列表页
        └── standalone-base-demo.html # 底座最小示例页
```

---

## opendesign-plus

**用途**：搭建带真实站点导航与页脚的页面时加载此 skill。覆盖 OpenDesignPlus 生态的**站点级组件**（承担整站框架的 OHeader / OHeaderMobile / OFooter / OCookieNotice / 导航工具项 / OPlusConfigProvider）与配套组合式函数（主题、登录态、多语言、断点）。

**适用场景**：
- 社区门户 / 内容站的整站骨架（导航 + 页脚 + Cookie 合规提示）
- 站点导航工具区装配（搜索 / 主题切换 / 用户 / 语言切换 / 源码仓入口）
- 主题集成（createTheme + data-o-theme）、登录态路由守卫、双语切换
- **无构建环境的单文件 HTML 里直接渲染这些组件**（原型页 / 演示页）
- 单文件与工程两种形态之间选型前核对组件可用性（含「element-plus 依赖只对整包成立、OHeader / OFooter 代码不引用它」的事实澄清）

**覆盖 10 个组件 + 4 组组合式函数**（基线 components 0.0.1-rc.115 / composables 0.0.1-rc.10）：

| 组件 | 说明 |
|------|------|
| OHeader / OHeaderMobile | 桌面 / 移动站点导航（含全宽下拉面板、平铺模式、抽屉） |
| OFooter | 站点页脚（列表式与沉浸式简单模式） |
| OHeaderSearch | 导航栏搜索（历史 / 热词 / 联想 / 以图搜图） |
| OHeaderTheme / OHeaderUser / OHeaderLanguageSwitcher / OHeaderSourceCode | 导航栏四个工具组件 |
| OCookieNotice | Cookie 合规提示条与同意明细对话框 |
| OPlusConfigProvider | 站点级组件全局配置注入 |

**单文件加载清单**：样式三件 + 脚本 12 步加载顺序、全局名对照与三处垫片（video.js / cropperjs 为条件加载行，不计步），均经真实浏览器链路验证（components UMD 待上游合入发布，发布前用本地构建产物）。

**与其他 skill 的关系**：
- 组件 API 与 `opendesign-components` 互补：那边是通用组件（页面内容），这边是站点级组件（整站骨架）
- token 取值看 `opendesign-tokens`；工程化集成惯例参考 `opendesign-application`

**目录结构**：
```
skills/opendesign-plus/
├── SKILL.md                          # 入口：安装 / 形态决策红线 / 主题配置 / 索引
├── CHANGELOG.md                      # 变更记录
└── references/
    ├── {name}.{visual|usage|style}.md  # 组件三文件拆分（同 opendesign-components 惯例）
    ├── use-theme.md / use-login.md / use-locale.md / use-screen.md
    ├── standalone-rendering.md          # 单文件 HTML（UMD + CDN）加载清单
    └── snapshots/                       # 各断点真实渲染截图
```

---

## Skill 之间的关系

```
   ┌── 设计阶段（HTML 原型） ───┐         ┌────── 开发阶段（Vue 代码） ──────┐
   │                          │         │                                │
   │   opendesign-design      │         │   opendesign-tokens   opendesign-scripts
   │   (HTML 设计原型生产)     │ ──转译──▶│   (CSS 变量)          (CLI 构建工具)
   │                          │         │       │                    │
   └──────────────────────────┘         │       │ 提供主题变量         │ gen:icon / build
                                        │       ▼                    ▼
                                        │   opendesign-components ◄──┘
                                        │   (52 个 Vue 3 UI 组件)
                                        │       │
                                        │       │ 被业务项目使用          opendesign-plus
                                        │       ▼                      (站点级组件：整站骨架，
                                        │  opendesign-application ◄────  两套脚手架已内置集成；
                                        │  (工程化集成 + 脚手架 +        前提是项目已使用或
                                        │   Code Review)                确需 OpenDesignPlus)
                                        │       │
                                        │       │ 指导业务项目落地
                                        │       ▼
                                        │    业务项目
                                        └────────────────────────────────┘
```

**两类典型使用路径**：

**A. 业务项目（开发侧）**：
1. 安装 `@opensig/opendesign` + `@opensig/opendesign-token`
2. clone 对应脚手架（Nuxt 或 Vite SPA）作为起点（参考 **opendesign-application**）
3. 选择主题，引入 token CSS（参考 **opendesign-tokens**）
4. 集成主题系统与样式基础设施（参考 **opendesign-application**）
5. 使用组件搭建页面（参考 **opendesign-components**）
5b. 搭整站导航 / 页脚 / Cookie 提示——项目已使用或确需 OpenDesignPlus 站点级组件时，参考 **opendesign-plus**（application 脚手架已内置集成）
6. 如有自定义图标，使用 `gen:icon`（参考 **opendesign-scripts**）

**B. 设计稿生产（设计侧）**：
1. 加载 **opendesign-design**，起手式读取 `global/hard-constraints.md` 锁定断点与取值白名单
2. 确认页面需求单与楼层工单后，按组件设计规范生成 HTML 设计原型（`--o-*` 语义 Token）
3. 通过 WebFetch 拉取最新 token / 栅格数据应用到生成的 HTML；需要图标时读取内置 SVG 资源

---

## 统计

| 指标 | 数量 |
|------|------|
| Skill 大类 | 7 |
| 工程化落地指南 | 5 reference + 2 脚手架 |
| 组件 Skill（代码侧） | 52 |
| 站点级组件 Skill（代码侧） | 10 组件 + 4 组组合式函数 |
| 脚本 Skill | 5 |
| Token 参考 | 7 |
| 组件设计规范（设计侧） | 27 |
| componentKey 变体索引 | 536 |
| 图标 componentKey 索引 | 187 |
| 代码直出约束/模板/示例 | 10 |
| 站点级单文件加载清单与快照 | 1 + 27 快照 |
| 参考文件总计 | 140 |