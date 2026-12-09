// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'

export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
      Components({
        resolvers: [
          AntDesignVueResolver({
            importStyle: false, // ant-design v4 是 CSS-in-JS，不需要
          }),
        ],
      }),
    ],
    optimizeDeps: {
      include: [
        '@iconify/vue',
        '@internationalized/date',
        '@vee-validate/zod',
        'ant-design-vue',
        'ant-design-vue/es',
        'big.js',
        'dayjs', // CJS
        'dexie',
        'reka-ui',
        'vee-validate',
        'zod',
      ],
    },
  },
  // build: {
  //   transpile: ['ant-design-vue'], // SSR 時避免 ESM/CJS 相關報錯
  // },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },
  // 設定 SPA 模式
  ssr: false,
  app: {
    // 對應你的 GitHub Repository 名稱，前後都要有斜線
    baseURL: '/calendar/',
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        }
      ]
    }
  }
})
