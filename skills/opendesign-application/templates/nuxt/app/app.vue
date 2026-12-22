<script setup lang="ts">
/**
 * @description 应用入口。负责 Nuxt 入口编排（OPlusConfigProvider + RouteAnnouncer + Layout + Page）
 *   与 SSR 主题默认值设置。骨架由 layouts/default.vue 承担，
 *   楼层内容由 pages/*.vue 承担。主题由 plugins/theme.ts 管理（SSR 提供 inject + 客户端接管 DOM）。
 *   OPlusConfigProvider 为 @opendesign-plus 组件（OHeader/OFooter 等）提供 locale/theme 上下文。
 */
import { OPlusConfigProvider } from '@opendesign-plus/components'
import { useTheme } from '@opendesign-plus/composables'

const { theme } = useTheme()

// SSR 默认主题：仅服务端通过 useHead 输出 data-o-theme="e.light"，作为首屏 HTML 的确定默认值。
// 客户端不要再用 useHead 写 data-o-theme：hydration 时会覆盖 createTheme 已按 cookie/系统偏好设置的属性。
if (import.meta.server) {
  useHead({
    htmlAttrs: {
      'data-o-theme': 'e.light',
    },
  })
}
</script>

<template>
  <OPlusConfigProvider :theme="theme">
    <NuxtLayout>
      <NuxtRouteAnnouncer/>
      <NuxtPage/>
    </NuxtLayout>
  </OPlusConfigProvider>
</template>

