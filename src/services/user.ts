import type {
  CodeType,
  Patient,
  PatientList,
  User,
  UserInfo
} from '@/types/user'
import { request } from '@/utils/request'

// 密碼登入
export const loginByPassword = (mobile: string, password: string) => {
  return request<User>('login/password', 'post', { mobile, password })
}

// 簡訊發送
export const sendMobileCode = (mobile: string, type: CodeType) => {
  return request<{ code: string }>('code', 'get', { mobile, type })
}

// 簡訊登入
export const loginByMobile = (mobile: string, code: string) => {
  return request<User>('login', 'post', { mobile, code })
}

// 取得使用者資訊
export const getUserInfo = () => {
  return request<UserInfo>('patient/myUser')
}

// 取得患者列表
export const getPatientList = () => {
  return request<PatientList>('patient/myList')
}

// 新增患者
export const addPatient = (patient: Patient) => {
  return request('patient/add', 'post', patient)
}

// 編輯患者
export const editPatient = (patient: Patient) => {
  return request('patient/update', 'put', patient)
}

// 刪除患者
export const delPatient = (id: string) => {
  return request(`patient/del/${id}`, 'delete')
}
