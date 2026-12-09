import { storageUser } from '@/constant/constant'
import type { User } from '@/types/user'
import { localCache } from '@/utils/cache'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 使用者資料
  const user = ref<User>()
  // localStorage 有資料時設定 user
  const localUser = localCache.getCache(storageUser)
  if (localUser) {
    user.value = localUser
  }

  // 設置使用者資料
  const setUser = (u: User) => {
    user.value = u
    localCache.setCache(storageUser, u)
  }

  // 刪除使用者資料
  const delUser = () => {
    user.value = undefined
    localCache.removeCache(storageUser)
  }

  return {
    user,
    setUser,
    delUser
  }
})
