// -----------------------user---------------------------------------------

import { IllnessTime } from '@/enum'

// userStore
export const storageUser = 'user'

// user-index
// 小工具列表
export const tools = [
  { label: '我的診療', path: '/user/consult' },
  { label: '我的處方', path: '/prescription' },
  { label: '家庭檔案', path: '/user/patient' },
  { label: '地址管理', path: '/user/address' },
  { label: '我的評價', path: '/' },
  { label: '官方客服', path: '/' },
  { label: '設置', path: '/' }
]

// user-patientPage
// 表單性別選項
export const genderOptions = [
  { label: '男', value: 1 },
  { label: '女', value: 0 }
]

// -----------------------Consult---------------------------------------------
// consultStore
export const storageConsult = 'consult'

// consult-index
// 選項列表
export const timeOptions = [
  { label: '一周內', value: IllnessTime.Week },
  { label: '一月內', value: IllnessTime.Month },
  { label: '半年內', value: IllnessTime.HalfYear },
  { label: '大於半年', value: IllnessTime.More }
]

export const flagOptions = [
  { label: '就診過', value: 0 },
  { label: '沒就診過', value: 1 }
]
