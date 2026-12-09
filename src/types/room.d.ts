import type { MsgType, PrescriptionStatus } from '@/enum'
import type { Patient } from './user'

export type Medical = {
  id: string
  name: string
  /** 金額 */
  amount: string
  avatar: string
  /** 規格資訊 */
  specs: string
  /** 用法用量 */
  usageDosag: string
  quantity: string
  /** 是否有處方，0 不是 1 是 */
  prescriptionFlag: 0 | 1
}

export type Prescription = {
  id: string
  /** 藥品訂單 ID */
  orderId: string
  createTime: string
  name: string
  /** 問診記錄 ID */
  recordId: string
  /** 性別 0 女 1 男 */
  gender: 0 | 1
  /** 性別文字 */
  genderValue: ''
  age: number
  /** 診斷資訊 */
  diagnosis: string
  /** 處方狀態 */
  status: PrescriptionStatus
  /** 藥品清單 */
  medicines: Medical[]
}

export type EvaluateDoc = {
  id?: string
  score?: number
  content?: string
  createTime?: string
  creator?: string
}

export type Message = {
  id: string
  msgType: MsgType
  from?: string
  /** 發信人頭像 */
  fromAvatar?: string
  to?: string
  /** 收信人頭像 */
  toAvatar?: string
  createTime: string
  msg: {
    content?: string
    picture?: Image
    /** 問診記錄，患者資訊 */
    consultRecord?: Consult & {
      patientInfo: Patient
    }
    /** 處方資訊 */
    prescription?: Prescription
    /** 評價資訊 */
    evaluateDoc?: EvaluateDoc
  }
}

// 消息分組列表
export type TimeMessages = {
  /** 分組消息最早時間 */
  createTime: string
  /** 消息陣列 */
  items: Message[]
  orderId: string
  /** 會話 ID */
  sid: string
}
