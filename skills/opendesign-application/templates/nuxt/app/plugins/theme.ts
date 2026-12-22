/**
 * @description 主题插件（SSR + 客户端）。使用 @opendesign-plus/composables 的 createTheme
 *   管理 data-o-theme 属性（light/dark 切换），与 OHeader/OHeaderTheme 组件配合使用。
 *   createTheme 内部已做 SSR 守卫（typeof window !== 'undefined'），SSR 时仅提供 inject 符号，
 *   客户端 hydrate 后接管 DOM 属性与 cookie 读写。app.vue 的 useHead 设置 SSR 默认值 'e.light'。
 */
import { createTheme } from '@opendesign-plus/composables'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(createTheme({
    cookieKey: 'opendesign-theme',
    // 主题 cookie 域：传当前站点主机名（或父域如 .example.com），空串会触发控制台告警且不落盘
    cookieDomain: typeof window !== 'undefined' ? window.location.hostname : '',
    attribute: 'data-o-theme',
    attributeLightValue: 'e.light',
    attributeDarkValue: 'e.dark',
  }))
})
