# AGENTS.md

本文件提供对 AI Agents 在此仓库中工作的指导。

---

## 仓库用途

**OpenDesign Skills** 是为 AI 编码工具（opencode 等）生成和维护的知识库。它包含 OpenDesign 生态（Vue 3 组件库、CLI 构建工具、设计令牌、Pixso 设计协作）的完整参考文档，用于：

1. 帮助开发者使用 OpenDesign 组件库搭建 Vue 页面
2. 帮助开发者配置和使用构建工具
3. 支持通过 **Pixso MCP** 从设计稿自动识别组件并生成代码
4. 支持按 OpenDesign 规范生产 HTML 设计原型（27 组件设计规范 + 7 楼层模板 + Token 硬约束）

## 仓库结构

```
.
├── README.md                      ← 总入口，包含所有 Skill 的索引和概览
├── LICENSE
├── AGENTS.md                      ← 本文件，AI 编码工具工作指导（第一层：生产指导）
├── package.json                   ← pnpm 工作流：skills:install / update / sync-agents + git hooks
├── skills-lock.json               ← 外部 skill（vue / nuxt / pinia 等 15 个）来源与哈希锁定
├── .gitignore                     ← 排除生成过程文件 + .agents/skills、.claude/skills、node_modules
├── .agents/                       ← agent 源目录（由 sync-agents 生成；存放外部下载 + 项目注入的 skill）
│   └── skills/                    ← 各子目录符号链接到 packages/skills/* 与 skills/*
├── .claude/                       ← Claude Code 读取的目录（.claude/skills → .agents/skills）
│   └── skills/                    ← 符号链接，指向 .agents/skills
├── packages/
│   ├── scripts/
│   │   └── sync-agents.js         ← 同步 .agents / .claude 的脚本（符号链接管理）
│   └── skills/
│       ├── skill-gen-guide/       ← Skill 生成与自评指南（内部 skill）
│       │   ├── SKILL.md           ← 索引 + 场景路由
│       │   └── references/
│       │       ├── code-skill-gen.md    ← 代码 Skill 生成详细流程
│       │       ├── design-skill-gen.md  ← 设计 Skill 生成详细流程
│       │       └── skill-review.md      ← 自评与进度管理
│       ├── changelog-guide/       ← 变更记录维护规范（独立 skill）
│       │   ├── SKILL.md           ← 何时触发 + 速查索引
│       │   └── references/
│       │       └── changelog.md   ← 条目格式、破坏性判定、维护流程、强制提醒
│       └── template-guide/        ← 脚手架模板维护指南（独立 skill）
│           ├── SKILL.md           ← 何时触发 + 跨模板同步总纲
│           └── references/
│               ├── template-sync.md    ← 跨模板同步原则与判定规则（总纲）
│               ├── template-agents.md  ← 脚手架 AGENTS.md 编写与更新规范
│               └── template-code.md    ← 脚手架模板代码维护规范
└── skills/
    ├── opendesign-application/     ← 工程化落地指南（主题集成 + 样式基础设施 + 脚手架 + code review）
    │   ├── SKILL.md               ← 工程化总纲 + 红线 + 起手式 + 参考文件索引（第二层）
    │   ├── CHANGELOG.md           ← 本 skill 变更记录（第二层）
    │   ├── references/
    │   │   ├── getting-started.md      ← 依赖安装、入口文件、样式引入顺序、useScreen()
    │   │   ├── theme-system.md         ← Pinia store、SSR hydration、社区切换、ThemeToggle（OSwitch）
    │   │   ├── styles-infrastructure.md← SCSS mixin 三套、全局注入、栅格容器、楼层结构、global.scss
    │   │   ├── project-layout.md       ← 目录结构、Nuxt vs SPA 差异对照、选型建议
    │   │   └── conventions.md          ← 硬规则、应用层约定、Code Review 检查清单
    │   └── templates/
    │       ├── nuxt/                   ← Nuxt 4 SSR 可运行脚手架（含项目级 AGENTS.md）
    │       │   ├── AGENTS.md           ← Nuxt 专属约束与项目级操作指导（第一层）
    │       │   ├── app/                ← Nuxt 4 应用代码
    │       │   ├── nuxt.config.ts      ← 模块注册 + css 数组 + SCSS 注入
    │       │   └── package.json
    │       └── vue-spa/                ← Vite + Vue 3 SPA 可运行脚手架（含项目级 AGENTS.md）
    │           ├── AGENTS.md           ← SPA 专属约束与项目级操作指导（第一层）
    │           ├── src/                ← SPA 应用代码
    │           ├── vite.config.ts      ← SCSS 注入 + 别名
    │           └── package.json
    ├── opendesign-components/     ← 48 个 Vue 3 UI 组件的 Skill（代码侧）
    │   ├── SKILL.md               ← 组件 Skill 索引与使用指南（第二层）
    │   ├── CHANGELOG.md           ← 本 skill 变更记录（第二层）
    │   └── references/
    │       ├── {component}.visual.md  ← 视觉识别（第三层：Skill 本体）
    │       ├── {component}.usage.md   ← 代码使用（第三层：Skill 本体）
    │       ├── {component}.style.md   ← 样式定制（第三层：Skill 本体）
    │       ├── {component}.review.md  ← 自评报告（仅开发期间，gitignore）
    │       └── _skill-gen-status.md   ← 进度追踪（仅开发期间，gitignore）
    ├── opendesign-scripts/        ← 5 个 CLI 命令的 Skill
    │   ├── SKILL.md
    │   ├── CHANGELOG.md           ← 本 skill 变更记录
    │   └── references/
    │       ├── {command}.md
    │       └── {command}.review.md
    ├── opendesign-tokens/         ← 设计令牌参考
    │   ├── SKILL.md
    │   ├── CHANGELOG.md           ← 本 skill 变更记录
    │   └── references/
    │       ├── tokens.md
    │       └── tokens-{theme}.md
    ├── opendesign-design/         ← HTML 设计原型生产 Skill（设计侧，27 组件 + 7 楼层模板）
    │   ├── SKILL.md               ← HTML 页面生成工作流 + 变量映射硬约束 + 图标处理规范（第二层）
    │   ├── CHANGELOG.md           ← 本 skill 变更记录（第二层）
    │   ├── README.md              ← 使用说明与目录结构（第二层）
    │   ├── components/            ← 27 个组件设计规范（第三层）
    │   │   └── {name}.md
    │   ├── floors/                ← 7 个楼层模板（第三层）
    │   │   └── {type}.md
    │   ├── global/                ← 全局约束与规范（必加载）
    │   │   ├── hard-constraints.md    ← 变量映射硬约束 + 组件组合规则（唯一真源）
    │   │   ├── interaction-rules.md   ← 通用交互规范（速查副本，真源 hard-constraints）
    │   │   ├── layout-rules.md        ← 栅格 / 断点 / 间距速查（速查副本，真源 hard-constraints）
    │   │   ├── component-doc-spec.md
    │   │   └── qa-checklist/
    │   │       └── component-html-qa-checklist.md
    │   └── references/            ← 索引、SVG 资源、HTML 示例（纯参考）
    │       ├── pixso-mcp-adapter/
    │       │   ├── component-keys.md  ← 536 个 UI 组件变体 componentKey 索引
    │       │   └── icon-keys.md       ← 187 个图标 componentKey 索引
    │       ├── designer-guide.md
    │       ├── examples/
    │       └── assets/
    ├── opendesign-codegen/        ← 代码直出 Skill（设计师侧，从设计意图直出合规 Vue+OpenDesign 代码）
    │   ├── SKILL.md               ← 四大约束 + 硬规则 + 工作流（第二层）
    │   ├── CHANGELOG.md           ← 本 skill 变更记录（第二层）
    │   └── references/
    │       ├── starter-page.vue        ← 合规 SFC 起手模板（真实 O 组件 + token + 响应式）
    │       ├── component-cheatsheet.md ← 设计意图 → OpenDesign 组件选用速查
    │       ├── engineering-rules.md    ← 工程落地约束
    │       ├── checklist.md            ← 生成后四维度自检清单
    │       └── examples/               ← feature-section.vue / list-filter-page.vue 示例
    └── opendesign-plus/           ← 站点级组件 Skill（代码侧，OpenDesignPlus 生态）
        ├── SKILL.md               ← 入口：安装 / 形态决策红线 / 主题配置 / 索引（第二层）
        ├── CHANGELOG.md           ← 本 skill 变更记录（第二层）
        └── references/
            ├── {name}.{visual|usage|style}.md  ← 组件三文件拆分（同 opendesign-components 惯例）
            ├── use-theme.md / use-login.md / use-locale.md / use-screen.md ← 组合式函数
            ├── standalone-rendering.md          ← 单文件 HTML（UMD + CDN）加载清单
            └── snapshots/                       ← 各断点真实渲染截图
```

> `skills/` 下采用**平铺结构**（每个组件/命令一个 `.md` 文件），适合直接链接和 RAG 按文件检索。若未来需要为单个组件添加多个文件（如 `.detail.md`），再按需引入文件夹结构。

## 内容分层原则

仓库中的内容按受众和用途分为三层，写入任何内容前应先判断它属于哪一层：

| 层级 | 名称 | 受众 | 典型文件 |
|------|------|------|---------|
| **第一层** | 生产指导 | AI 编码工具（写作者） | `AGENTS.md`、`packages/skills/skill-gen-guide/`、`*.review.md`、`_skill-gen-status.md` |
| **第二层** | 共享约定 | Skill 调用者（跨 Skill 公共上下文） | `skills/*/SKILL.md`（含 `last_update` 字段）、`skills/*/CHANGELOG.md` |
| **第三层** | Skill 本体 | Skill 调用者（AI 工具 / 开发者） | `skills/*/references/{name}.{visual|usage|style}.md`（组件 skill 三文件拆分） |

**判断标准：这段内容是否需要随 Skill 一起分发给使用者？**

- **是** → 放入 Skill 本体（第三层）或跨 Skill 共享约定（第二层）
- **否，只在生成时有用** → 放入第一层文件

> **与 CHANGELOG 的对应**：只有第二层和第三层（`skills/` 目录）的变更才记入对应 skill 的 `CHANGELOG.md`。第一层内容（`packages/skills/`、`AGENTS.md`）的受众是 AI 写作者而非 Skill 使用者，变更不影响已交付产物，使用者无需据此判断是否重新安装——因此不记入。


## Agent 目录同步

本仓库通过 `packages/scripts/sync-agents.js` 把项目自编 skill 与外部下载 skill 统一注入到各 AI coding agent 的读取目录。**`.agents/` 与 `.claude/` 下的 `skills/` 子目录由脚本生成，不要手动编辑、不要手动提交**（已被 `.gitignore` 排除）。

### 同步内容与优先级

`sync-agents` 当前同步一个子目录 `skills`，其来源按**优先级降序**合并：

| 优先级 | 源目录 | 内容 | 同名冲突处理 |
|---|---|---|---|
| 1（高） | `packages/skills/` | 项目自编 skill（如 `skill-gen-guide`） | 以此为准 |
| 2（补充） | `skills/` | 对外分发的 OpenDesign skill（`opendesign-components` 等） | 仅注入上层未出现的子目录 |

外部下载的 skill（由 `pnpm skills:install` 安装，见 `skills-lock.json`）也会落入 `.agents/skills/`，与上述项目源合并。

### 目录与符号链接关系

```
.agents/skills/{name}        ← 真实存放点（外部下载 + 项目注入汇聚于此）
.claude/skills               ← 符号链接，指向 .agents/skills
.claude/CLAUDE.md            ← 符号链接，指向根 AGENTS.md
```

- `.agents/` 是**源目录**：外部 skill 下载到这里，项目自编 skill 通过符号链接注入这里
- `.claude/` 是**消费目录**：Claude Code 只读这里；其下子目录与文件全部是指向 `.agents/` 或根目录的符号链接
- 其他 AI coding agent（opencode 等）按相同模式接入，只需把自己的读取目录链接到 `.agents/`

### 自动触发时机

`package.json` 通过 `simple-git-hooks` 注册了两个钩子，**无需手动执行**：

| 钩子 | 触发命令 | 何时运行 |
|---|---|---|
| `post-merge` | `pnpm sync-agents` | `git pull` / `git merge` 合并完成后 |
| `post-checkout` | `pnpm sync-agents` | `git checkout` / `git switch` 切换分支后 |

因此 clone 仓库并 `pnpm install` 后，首次 `git pull` 或切换分支即会自动重建 `.agents/` 与 `.claude/`。手动执行用 `pnpm sync-agents`。

### 外部 skill 锁定

`skills-lock.json` 锁定从 GitHub 安装的 15 个外部 skill（来源：`antfu/skills`、`anthropics/skills`、`vuejs-ai/skills`、`vueuse/skills`、`vercel-labs/agent-skills`），每个 skill 记录 `source` / `sourceType` / `skillPath` / `commit` / `computedHash` 五个字段（`commit` 为安装时上游仓库的提交哈希）。新增或升级外部 skill 用：

```bash
pnpx skills@latest add xxx -p   # 新增外部 skill，自动写入 skills-lock.json
pnpm skills:install              # 按 skills-lock.json 安装到 .agents/skills/
pnpm skills:update               # 拉取最新版并更新 lock 文件
```

> 外部 skill 与项目自编 skill 同名时，**项目自编优先**（见上方优先级表）。
> 外部 skill 的变更（新增、升级、移除）不记录在 CHANGELOG 中。

## 操作指南索引

| 任务 | 参考文件 |
|------|---------|
| 生成/更新组件或脚本 Skill（代码侧） | [`skill-gen-guide/references/code-skill-gen.md`](packages/skills/skill-gen-guide/references/code-skill-gen.md) |
| 生成/更新组件设计规范 Skill（设计侧） | [`skill-gen-guide/references/design-skill-gen.md`](packages/skills/skill-gen-guide/references/design-skill-gen.md) |
| 完成 Skill 后的自评与进度更新（代码 + 设计） | [`skill-gen-guide/references/skill-review.md`](packages/skills/skill-gen-guide/references/skill-review.md) |
| 断点定义、Slot 约定、CSS 变量规则 | [`skill-gen-guide/references/code-skill-gen.md`](packages/skills/skill-gen-guide/references/code-skill-gen.md) |
| HTML 楼层生成工作流、变量映射硬约束、图标处理规范 | [`skills/opendesign-design/SKILL.md`](skills/opendesign-design/SKILL.md) |
| 变更记录维护（CHANGELOG + `last_update`） | [`changelog-guide/references/changelog.md`](packages/skills/changelog-guide/references/changelog.md) |
| Agent 目录同步、外部 skill 安装 | 本文件「[Agent 目录同步](#agent-目录同步)」章节 |
| 修改脚手架模板（AGENTS.md / 代码 / 配置 / 组件） | [`template-guide/references/template-sync.md`](packages/skills/template-guide/references/template-sync.md) + [`template-agents.md`](packages/skills/template-guide/references/template-agents.md) + [`template-code.md`](packages/skills/template-guide/references/template-code.md) |

## 全局约定（详见 skill-gen-guide）

生成 Skill 时必须遵守以下规则。完整定义见 [`skill-gen-guide/references/code-skill-gen.md`](packages/skills/skill-gen-guide/references/code-skill-gen.md) 末尾「全局约定」章节：

- **组件命名**：所有组件以 `O` 前缀命名（OButton、OInput 等）
- **响应式断点**：两套体系（opendesign isPhonePad / openEuler Portal screen.scss）
- **Slot 约定**：未传入时不渲染；外层 slot 使用时内部子 slot 全失效
- **触控 vs 指针**：通过 `isTouchDevice` 区分，影响 hover 交互
- **CSS 变量覆盖**：无需 `:deep`，直接在样式中覆盖
- **文件组织**：组件 Skill 按用途拆分为三文件（`{name}.visual.md` + `{name}.usage.md` + `{name}.style.md`），脚本/Token Skill 保持单文件（`{name}.md`），reference 文件头部包含交叉引用导航链接（格式见 `skill-gen-guide`）

## 内容更新原则：融合而非补丁

修正或更新 Skill 内容时，必须采用**融合**方式——把正确信息自然地融入现有描述，而不是用**补丁**式说明生硬地标注差异。统一标准是：**更新后的文档应当像从未出过错一样自然，而不是带着“此处曾有过错”的补丁痕迹。**

### 核心规则

- ❌ **禁止补丁式说明**：不要写“OpenDesign 无独立 X 组件，用 Y 实现”这类注脚。这会把一个**不存在的概念**引入文档——使用者本来不知道有 X，你一提反而增加了认知负担和犯错可能。
- ✅ **采用融合方式**：直接删除对不存在/错误对象的引用，让文档只描述**真实存在**的事物。不提，就不会犯错。

### 适用范围

适用于所有内容更新场景：修正错误引用、更新过时内容、补充缺失信息。凡是需要改动已有 Skill 文本时，都应让结果“自然融入”而非“打补丁”。

## 规范改版时的示例同步

`skills/opendesign-design/` 下组件规范（`components/`）与楼层模板（`floors/`）改版时，改动不止规范正文——逐个核对引用该规范的示例是否受本次改版影响，受影响的与规范同批修：

1. **排查引用方**：`references/examples/` 下头部声明「对应规范 / 对应模板」指向该文件的示例页（含楼层模板验收页），以及后续落地的底座模板——底座也是示例的一种，同一张检查单过一遍；
2. **逐项核对**：按改版后的规范逐格比对示例的规格值（尺寸、间距、颜色、字号、交互状态），受影响的示例同步修，修完在浏览器实际打开核对，改动按「融合而非补丁」原则改到看不出补丁痕迹；
3. **更新版本锚**：示例页头部标注的「规范版本锚」（对应规范的最后改版日期）同步更新。锚是检测辅助不是触发：锚超期不拦截任何操作，只提示「示例可能滞后于规范、需要复核」，超期未复核的示例靠锚一眼可辨。

## 变更记录规范（CHANGELOG）

变更记录维护的完整规范已提炼为独立 skill **changelog-guide**，详见 [`changelog.md`](packages/skills/changelog-guide/references/changelog.md)。本节只保留速查索引：

| 要查什么 | 去哪看 |
|---------|--------|
| **记录范围**（只有 `skills/` 目录下的 Skill 变更才记入；`packages/skills/` 内部 Skill 不记入） | changelog-guide → changelog |
| **文件位置**（各 skill 自带 `CHANGELOG.md`，根目录不再设总览） | changelog-guide → changelog |
| `last_update` 字段格式与语义 | changelog-guide → changelog |
| CHANGELOG 条目格式与分类（新增 / 更新 / 修正 / 移除 / ⚠️ 破坏性） | changelog-guide → changelog |
| ⚠️ 破坏性的判定标准 | changelog-guide → changelog |
| 维护流程（自评 → CHANGELOG → last_update） | changelog-guide → changelog |
| 条目写法原则（不照搬 commit message） | changelog-guide → changelog |
| 回答后强制提醒模板 | changelog-guide → changelog |

## 常见场景

### 场景 1：需要生成某个新组件的 Skill

1. 指定组件名（如 "Dialog"）
2. 读取 [`skill-gen-guide`](packages/skills/skill-gen-guide/SKILL.md) 的代码侧 reference，按 7 步流程执行
3. 生成 Skill 文件到 `skills/opendesign-components/references/dialog.usage.md`（参见 SKILL.md 命名约定：`{name}.{visual|usage|style}.md`）
4. 按 [`skill-gen-guide/references/skill-review.md`](packages/skills/skill-gen-guide/references/skill-review.md) 完成自评，生成 `dialog.review.md`
5. 更新 `_skill-gen-status.md`

### 场景 2：发现组件源码有缺陷

1. 先修正源码（如补充 JSDoc 或新增 case 文件）
2. 提交 commit（记录修正原因）
3. 再生成或更新 Skill
4. 在 `{component}.review.md` 中详细记录修正清单

### 场景 3：支持 Pixso MCP 协同（代码侧 Skill）

1. 确保布局结构图的准确性（与 Playwright 快照对齐）
2. 在 `visual.md` 中使用设计工具术语（"自动布局""固定宽度"等）
3. 标注各 slot/prop 在视觉上的位置和尺寸规律
4. 响应式行为表清晰地展示多断点变化

详细写作规范见 [`skill-gen-guide/references/code-skill-gen.md`](packages/skills/skill-gen-guide/references/code-skill-gen.md) 的「Pixso MCP 协同指南」章节。

### 场景 4：生成或更新组件设计 Spec（设计侧 Skill）

1. 指定组件名（如 "Button"）
2. 读取 [`skill-gen-guide`](packages/skills/skill-gen-guide/SKILL.md) 的设计侧 reference，按其中的 Pixso MCP 调用顺序提取设计稿信息
3. 通过 WebFetch 拉取最新的栅格 / token 上游 JSON（不要 bundle 到本地）
4. 生成 Skill 文件到 `skills/opendesign-design/components/{name}.md`
5. 按 [`skill-gen-guide/references/skill-review.md`](packages/skills/skill-gen-guide/references/skill-review.md) 的设计侧维度自评，写入 `{name}.review.md`
6. 更新 `skills/opendesign-design/components/_skill-gen-status.md`

### 场景 5：`.agents/` 或 `.claude/` 缺失 / 未同步

clone 后或切换分支后，agent 读取不到 skill 时：

1. 确认已执行 `pnpm install`（首次必装，会注册 `simple-git-hooks`）
2. 手动跑一次 `pnpm sync-agents`，观察输出是否出现 `✅ 同步完成`
3. 检查 `.agents/skills/` 下是否出现期望的子目录；若缺失，确认 `packages/skills/` 与 `skills/` 下对应目录存在
4. 检查 `.claude/skills` 是否为指向 `.agents/skills` 的符号链接（Windows 下需开发者模式或管理员权限，否则符号链接可能创建失败）
5. 外部 skill 缺失：`pnpm skills:install` 按 `skills-lock.json` 重新安装

> **不要**手动在 `.agents/` 或 `.claude/` 下创建 / 编辑文件——这些目录由脚本生成，下次同步会覆盖。

### 场景 6：修改脚手架模板

修改 `skills/opendesign-application/templates/` 下的任何文件时，使用独立 skill **template-guide**。核心原则：改动前先判断是跨模板通用还是平台特异——通用改动必须同步到所有模板，各自适配特异机制。详见 [`references/template-sync.md`](packages/skills/template-guide/references/template-sync.md)（总纲）、[`references/template-agents.md`](packages/skills/template-guide/references/template-agents.md)（AGENTS.md）与 [`references/template-code.md`](packages/skills/template-guide/references/template-code.md)（代码）。

## 常见问题

**Q: Skill 文件很长，怎么组织代码示例？**

A: 按场景组织，每个场景一段完整的 Vue 片段。示例需要能直接复制使用。

**Q: *.review.md 文件会被提交吗？**

A: 不会。`.gitignore` 中已排除 `*.review.md` 和 `*-status.md`，仅在本地开发期间保留。

**Q: 如何判断某个 prop 是否必填？**

A: 检查 `types.ts` 中的定义：
- 无默认值 + 非可选（非 `?`）= 必填
- 有默认值或可选（`?`） = 可选

**Q: 多个 Skill 在同一个文件中怎么处理？**

A: 如果有多个相关的 sub-component（如 OFormItem 是 OForm 的子组件），在主组件的 Skill 中作为独立小节输出，不单独创建文件。

**Q: `.agents/` 和 `.claude/` 下的文件能手动改吗？**

A: 不能。这两个目录下的 `skills/` 子目录由 `sync-agents` 生成（符号链接 + 外部下载），已被 `.gitignore` 排除、不提交。手动改动会在下次 `pnpm sync-agents` 或 `git pull` 后被覆盖。要改内容，改源目录（`packages/skills/` 或 `skills/`），再跑一次同步。

**Q: 怎么新增一个外部 skill？**

A: 使用 `pnpx skills@latest add xxx -p` 命令添加，添加后 `skills-lock.json` 会自动生成对应的记录信息，后续 `pnpm skills:install` 时会自动安装到 `.agents/skills/`。

**Q: sync-agents 报「符号链接创建失败」（Windows）怎么办？**

A: Windows 创建符号链接需满足以下任一条件：① 启用开发者模式（设置 → 隐私和安全性 → 开发者选项）；② 以管理员身份运行终端；③ 给 `pnpm.exe` 进程 `SeCreateSymbolicLinkPrivilege`。否则脚本会降级为复制目录，但 `.claude/skills` 的链接关系会失效，建议优先开启开发者模式。

## 项目上下文

- **OpenDesign 组件库**：`@opensig/opendesign`，48 个 Vue 3 UI 组件
- **OpenDesign 脚本工具**：`@opensig/open-scripts`，5 个 CLI 命令
- **设计令牌**：`@opensig/opendesign-token`，6 套主题的 CSS 变量体系
- **Pixso 设计协作**：21 个组件的 Pixso 设计规范、536 个 componentKey 变体、187 个图标

## 与其他仓库的关联

当修改或补充组件 Skill 时，通常需要跨仓库操作：

1. **组件源码**：@opensig/opendesign 的 `packages/components/{name}/`
2. **docs 子包**（Playwright 快照）：`packages/docs/__snapshots__/{name}/`
3. **令牌相关**：如有涉及样式变量，参考 @opensig/opendesign-token
4. **脚本工具**：@opensig/open-scripts，用于 `gen:icon` 等命令

---

**最后更新**：2026-12-22