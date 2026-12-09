import type { PageParams } from '@/types/consult'
import type { PrescriptionOrderPage } from '@/types/prescription'
import { request } from '@/utils/request'

// 取得處方列表
export const getPrescriptionOrderList = (params: PageParams) => {
  return request<PrescriptionOrderPage>(
    `patient/consult/prescription`,
    'get',
    params
  )
}
