// vant 元件樣式
import 'vant/lib/index.css'

// 自訂 css
import './assets/styles/main.scss'

import { createApp } from 'vue'
import { pinia } from './stores/index.ts'
import App from './App.vue'
import router from './router'

// 引入 svg 圖標
import 'virtual:svg-icons-register'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')
