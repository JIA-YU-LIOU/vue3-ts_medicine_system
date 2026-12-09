import type { OrderType } from '@/enum'
import type { Medical, Prescription } from './room'
import type { PageParams } from './consult'

// 藥品訂單付款資料
export type OrderPre = {
  id: string
  couponId: string
  pointDeduction: number
  couponDeduction: number
  /** 應付金額 */
  payment: number
  /** 運費 */
  expressFee: number
  /** 實付款金額 */
  actualPayment: number
  /** 藥品訂單 */
  medicines: Medical[]
}

// 收件資訊
export type AddressItem = {
  id: string
  mobile: string
  receiver: string
  province: string
  city: string
  county: string
  addressDetail: string
  /** 是否為默認地址，0 不是 1 是 */
  isDefault: 0 | 1
}

type Address = Omit<AddressItem, 'isDefault'>

// 藥品訂單詳細資料
export type OrderDetail = {
  id: string
  /** 藥品訂單編號 */
  orderNo: string
  /** 訂單類型 */
  type: number
  createTime: string
  prescriptionId: string
  status: OrderType
  statusValue: string
  /** 藥品清單 */
  medicines: Medical[]
  /** 支付倒數時間 */
  countDown: number
  addressInfo: Address
  /** 物流資訊 */
  expressInfo: {
    /** 現在位置 */
    content: string
    /** 最新時間 */
    time: string
  }
  /** 支付時間 */
  payTime: string
  /** 支付方式 */
  paymentMethod?: 0 | 1
  /** 應付金額 */
  payment: number
  pointDeduction: number
  couponDeduction: number
  expressFee: number
  /** 實付金額 */
  actualPayment: number
  /** 問診室 ID */
  roomId: string
}

// 藥品訂單列表查詢參數
export type MedicalOrderListParams = PageParams & {
  status: OrderType
}

// 藥品訂單
export type MedicalOrderItem = Pick<
  OrderDetail,
  | 'id'
  | 'orderNo'
  | 'status'
  | 'paymentMethod'
  | 'medicines'
  | 'pointDeduction'
  | 'couponDeduction'
  | 'expressFee'
  | 'actualPayment'
> & {
  couponId: string | null
}

// 藥品訂單列表
export type MedicalOrderPage = {
  pageTotal: number
  total: number
  rows: MedicalOrderItem[]
}

// 物流資訊
export type Express = {
  id: string
  /** 物流資訊內容 */
  content: string
  createTime: string
  status: ExpressStatus
  statusValue: string
}

// 物流經緯度
export type Location = {
  /** 經度 */
  longitude: string
  /** 緯度 */
  latitude: string
}

// 訂單物流狀態
export type Logistics = {
  /** 預計送達時間 */
  estimatedTime: string
  /** 物流公司名 */
  name: string
  /** 物流編號 */
  awbNo: string
  /** 最新物流狀態 */
  status: ExpressStatus
  statusValue: string
  /** 物流資訊列表 */
  list: Express[]
  /** 運送路徑列表 */
  logisticsInfo: Location[]
  /** 目前運送位置 */
  currentLocationInfo: Location
}
