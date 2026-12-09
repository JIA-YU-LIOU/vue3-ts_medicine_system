import type { ConsultType, IllnessTime } from '@/enum'
import type { Patient } from './user'

// 文章型別：關注醫生的文章｜推薦的文章｜減脂｜飲食
export type KnowledgeType = 'like' | 'recommend' | 'fatReduction' | 'food'

// 文章資訊型別
export type Knowledge = {
  id: string
  title: string
  coverUrl: string[]
  topic: string
  collectionNumber: number
  commentNumber: number
  creatorName: string
  creatorAvatar: string
  creatorHospatalName: string
  likeFlag: 0 | 1
  content: string
  creatorDep: string
  creatorTitles: string
  creatorId: string
}

// 文章列表
export type KnowledgeList = Knowledge[]

// 文章列表帶分頁
export type KnowledgePage = {
  pageTotal: number
  total: number
  rows: KnowledgeList
}

// 通用的分頁查詢參數
export type PageParams = {
  /** 當前頁數 */
  current: number
  /** 每頁資料筆數 */
  pageSize: number
}

// 文章列表查詢參數
export type KnowledgeParams = PageParams & {
  type: KnowledgeType
}

// 醫生卡片資訊
export type Doctor = {
  id: string
  name: string
  avatar: string
  hospitalName: string
  gradeName: string
  depName: string
  positionalTitles: string
  likeFlag: 0 | 1
  serviceFee: number
  consultationNum: number
  score: number
  major: string
}

// 醫生列表
export type DoctorList = Doctor[]

// 醫生列表帶分頁
export type DoctorPage = {
  pageTotal: number
  total: number
  rows: DoctorList
}

// 關注的類型，醫生｜文章｜百棵話題｜疾病
export type FollowType = 'doc' | 'knowledge' | 'topic' | 'disease'

// 圖片列表
export type Image = {
  id: string
  url: string
}

// 問診記錄
export type Consult = {
  id: string
  type: ConsultType
  /** 即時問診類型，0 普通 1 三甲 */
  illnessType: 0 | 1
  depId: string
  illnessDesc: string
  illnessTime: IllnessTime
  /** 是否就診過，0 未就診過 1 就診過 */
  consultFlag: 0 | 1
  pictures: Image[]
  patientId: string
  couponId: string
}

// 問診記錄-全部可選
export type PartialConsult = Partial<Consult>

// 二級科室
export type SubDep = {
  id: string
  name: string
}

// 主科室
export type TopDep = SubDep & {
  child: SubDep[]
}

// 問診記錄
export type ConsultIllness = Pick<
  PartialConsult,
  'illnessDesc' | 'illnessTime' | 'consultFlag' | 'pictures'
>
// 問診訂單預付款參數
export type ConsultOrderPreParams = Pick<PartialConsult, 'type' | 'illnessType'>

// 問診訂單預付款資訊
export type ConsultOrderPreData = {
  /** 積分折抵 */
  pointDeduction: number
  /** 優惠券折抵 */
  couponDeduction: number
  /** 優惠券 ID */
  couponId: string
  /** 需付款 */
  payment: number
  /**實際付款 */
  actualPayment: number
}

// 問診訂單
export type ConsultOrderItem = Consult & {
  createTime: string
  /** 醫生資訊 */
  docInfo?: Doctor
  /** 病患資訊 */
  patientInfo: Patient
  /** 訂單編號 */
  orderNo: string
  status: OrderType
  /** 訂單狀態文字 */
  statusValue: string
  /** 問診類型 */
  typeValue: string
  /** 倒數時間 */
  countdown: number
  /** 處方 ID */
  prescriptionId?: string
  /** 評價 ID */
  evaluateId: number
  /** 應付款 */
  payment: number
  /** 優惠券折抵 */
  couponDeduction: number
  /** 積分折抵 */
  pointDeduction: number
  /** 實際付款 */
  actualPayment: number
}

// 訂單列表查詢參數
export type ConsultOrderListParams = PageParams & {
  type: ConsultType
}

// 訂單列表
export type ConsultOrderPage = {
  pageTotal: number
  total: number
  rows: ConsultOrderItem[]
}
