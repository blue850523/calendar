// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'

export default defineNuxtConfig({
  modules: ['@pinia/nuxt', '@vite-pwa/nuxt', '@nuxt/icon/module', '@nuxt/fonts'],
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
        'dexie-export-import',
        'reka-ui',
        'vee-validate',
        'zod',
      ],
    },
    server: {
      allowedHosts: ['.trycloudflare.com'],
    },
  },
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
      title: '萬能行事曆',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#f9f3f4' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },  // 舊版 iOS 相容
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/calendar/pwa-192x192.png?v=2' },
        { rel: 'apple-touch-icon', href: '/calendar/pwa-192x192.png?v=2' }
      ]
    }
  },
  pwa: {
    registerType: 'autoUpdate', // 有新版本時自動更新
    manifest: {
      name: '萬能行事曆', // 安裝後顯示的完整名稱
      short_name: '萬能行事曆', // 桌面圖示下方的簡短名稱
      description: '結合行事曆, 記帳, 備忘, 用藥提醒',
      theme_color: '#f9f3f4', // 視窗頂部標題列顏色
      background_color: '#f9f3f4', // 啟動畫面背景色
      display: 'standalone', // 隱藏瀏覽器網址列，呈現獨立桌面視窗
      scope: '/calendar/', // 必須與 baseURL 一致
      start_url: '/calendar/', // 點擊桌面圖示開啟的起始網址
      icons: [
        {
          src: 'pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    },
    generateSW: {
      // 離線快取設定，確保重新整理或離線時能正常運作
      navigateFallback: '/calendar/',
      // 告訴 PWA：安裝 Service Worker 時，要預先下載並快取哪些檔案
      globPatterns: ['**/*.{js,css,html,png,svg,ico,woff2}']
    },
  },
  icon: {
    // 建議加上 provider: 'none'，徹底禁止執行時連網抓圖示，強制全走本地打包
    provider: 'none',
    // 將程式碼中掃描到的圖示打包進本地 bundle，離線也能顯示
    clientBundle: {
      // scan: true,
      scan: {
        // 注意：自訂 globInclude 會覆蓋預設值，務必保留原本的 vue 等副檔名
        globInclude: ['**/*.{vue,jsx,tsx,md,mdc,mdx,yml,yaml,ts,js}'],
      },
    },
  },
})
