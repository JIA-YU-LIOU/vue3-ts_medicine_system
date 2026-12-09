import router from '@/router'
import { useUserStore } from '@/stores'
import axios, { type AxiosError, type Method } from 'axios'
import { showToast } from 'vant'

// axios 實例配置
const http = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: Number(import.meta.env.VITE_BASE_URL)
})

// request 攔截器
http.interceptors.request.use(
  (config) => {
    // 設定 token
    const userStore = useUserStore()
    if (userStore.user?.token && config.headers) {
      config.headers.Authorization = `Bearer ${userStore.user.token}`
    }

    return config
  },
  (err) => Promise.reject(err)
)

// response 攔截器
http.interceptors.response.use(
  (res) => {
    // 處理業務失敗
    if (res.data.code !== 10000) {
      showToast(res.data.message || '請求錯誤')
      return Promise.reject(res.data)
    }
    return res.data
  },
  (err: AxiosError) => {
    // 處理401錯誤
    if (err.response?.status === 401) {
      // 刪除 user 資料，跳轉登入(保留當前rul)
      const userStore = useUserStore()
      userStore.delUser()
      router.push({
        path: '/login',
        query: { returnUrl: router.currentRoute.value.fullPath }
      })
    }
    Promise.reject(err)
  }
)

// response 型別
interface Data<T> {
  code: number
  message: string
  data: T
}

// 函數封裝
export const request = <T>(
  url: string,
  method: Method = 'GET',
  submitData?: object
) => {
  return http.request<any, Data<T>>({
    url,
    method,
    [method.toUpperCase() === 'GET' ? 'params' : 'data']: submitData
  })
}
