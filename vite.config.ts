import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// 設定 mock
import { viteMockServe } from 'vite-plugin-mock'

// 動態操作 index.html
import { createHtmlPlugin } from 'vite-plugin-html'

// 設定組件自動註冊的插件
import Components from 'unplugin-vue-components/vite'
// 設定 vant UI 組件庫的解析器
import { VantResolver } from 'unplugin-vue-components/resolvers'

// 設定 svg 圖標管理
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  test: {
    environment: 'happy-dom'
  },
  plugins: [
    vue(),
    Components({
      // 自動產生型別宣告
      dts: 'src/types/components.d.ts',
      resolvers: [
        VantResolver({
          // 不重複載入樣式
          importStyle: false
        })
      ]
    }),
    createSvgIconsPlugin({
      // 指定需要缓存的圖標文件夹
      iconDirs: [path.resolve(process.cwd(), 'src/icons')],
      // 指定symbolId格式
      symbolId: 'icon-[dir]-[name]'
    }),
    viteMockServe({
      mockPath: 'src/mock',
      enable: true
    }),
    createHtmlPlugin()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
