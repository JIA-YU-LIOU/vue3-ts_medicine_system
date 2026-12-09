// 使用者登入資訊
export type User = {
  token: string
  id: string
  account: string
  mobile: string
  avatar: string
}

// 使用者資訊
type OmitUser = Omit<User, 'token'>
export type UserInfo = OmitUser & {
  likeNumber: number
  collectionNumber: number
  score: number
  couponNumber: number
  orderInfo: {
    paidNumber: number
    receivedNumber: number
    shippedNumber: number
    finishedNumber: number
  }
}

// 簡訊驗證碼類型：登入 | 註冊 | 修改手機號碼 | 忘記密碼 | 綁定手機號碼
export type CodeType =
  'login' | 'register' | 'changeMobile' | 'forgetPassword' | 'bindMobile'

// 家庭檔案-患者資訊
export type Patient = {
  id?: string
  name: string
  idCard: string
  /** 1 為預設，0 為非預設 */
  defaultFlag: 0 | 1
  /** 0 為男性，1 為女性 */
  gender: 0 | 1
  genderValue?: string
  age?: number
}

// 家庭檔案-患者資訊列表
export type PatientList = Patient[]
