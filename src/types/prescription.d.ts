import type { Prescription } from './room'

// 處方訂單列表
export type PrescriptionOrderPage = {
  pageTotal: number
  total: number
  rows: Prescription[]
}
