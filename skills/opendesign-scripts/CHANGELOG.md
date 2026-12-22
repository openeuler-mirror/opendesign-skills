# Changelog

本文件记录 `opendesign-scripts` skill 的变更，供使用者判断是否需要重新安装。`SKILL.md` frontmatter 的 `last_update` 字段与本文件中最新条目日期对应。

分类：新增 / 更新 / 修正 / 移除 / ⚠️ 破坏性（破坏性表示按旧版 skill 已生成的产物失效或违规，需复核）。

---

## 2026-12-22

### 更新
- `references/gen-icon.md` 补「适用场景」说明：gen:icon 不要求项目使用 OpenDesign 组件库或设计系统，只依赖 `@opensig/open-scripts`。
- `references/gen-icon.md`「图标组件的导入方式」补 OpenDesign 脚手架模板的实际路径与别名：Nuxt 输出到 `app/icon-components/`、Vue SPA 输出到 `src/icon-components/`，均通过 `#icons` 导入 `AppIcon*` 组件。
- `SKILL.md` frontmatter `last_update` → 2026-12-22。

---

## 2026-07-06

### 更新
- SKILL.md 索引层新增版本标注行 `@opensig/open-scripts **v1.0.6**（2026-07 生成），最低依赖版本 ≥1.0.6` 及脚本 ReleaseNote 链接。

---

> 本 CHANGELOG 自 2026-07-25 起从仓库根目录迁移至各 skill 目录。更早的变更详见 `git log`。
