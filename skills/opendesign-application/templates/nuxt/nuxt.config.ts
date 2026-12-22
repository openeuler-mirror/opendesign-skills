// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  compatibilityDate: '2026-07-01',
  modules: [
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],
  alias: {
    // 图标组件入口别名：指向 gen:icon 产物目录（app/icon-components/index.ts）
    '#icons': fileURLToPath(new URL('./app/icon-components', import.meta.url)),
  },
  css: [
    // —— CSS Reset（归零 UA 默认样式，必须在 Token 之前确保归零最早生效）——
    '~/assets/styles/reset.scss',
    // —— OpenDesign 样式（顺序不可调换：Token 必须先于组件样式）——
    // 1. 主题 Token：提供 --o-color-* / --o-r-* 等 CSS 变量，并自动 @import 响应式 token
    '@opensig/opendesign-token/themes/e.light.token.css',
    '@opensig/opendesign-token/themes/e.dark.token.css',
    // 2. 鸿蒙字体（分片加载，按 unicode-range 切片懒加载）—— body font-family 由 global.scss 应用）
    // 会在 Nuxt dev/SSR 经 Node 原生 ESM loader 加载，Node 无法识别 .css 扩展名导致启动报错
    '@opensig/opendesign-token/fonts/font-harmony.css',
    // 3. OpenDesign 组件库 OpenEuler 主题样式（使用上述 Token 变量，含 OButton/OInput/ODivider 等基础组件）
    '@opensig/opendesign/es/theme/openeuler/index.css',
    // 4. @opendesign-plus 组件样式（OHeader/OFooter/OHeaderTheme 等布局组件）
    '@opendesign-plus/components/styles',
    // 5. 项目全局样式（可在上述基础上覆盖）
    '~/assets/styles/global.scss',
  ],
  nitro: {
    externals: {
      // element-plus 把 @popperjs/core 声明为 @sxzz/popperjs-es 的 npm 别名，
      // Nitro 追踪依赖时按真实包名输出到 .output/server/node_modules，
      // 这里补回别名链接，避免生产服务解析 @popperjs/core 失败。
      traceAlias: {
        '@sxzz/popperjs-es': '@popperjs/core',
      },
    },
  },
  vite: {
    optimizeDeps: {
      include: ['@opensig/opendesign', '@opendesign-plus/components'],
    },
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
