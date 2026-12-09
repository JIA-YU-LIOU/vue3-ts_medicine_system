import type {
  ConsultOrderItem,
  ConsultOrderListParams,
  ConsultOrderPage,
  ConsultOrderPreData,
  ConsultOrderPreParams,
  DoctorPage,
  FollowType,
  Image,
  KnowledgePage,
  KnowledgeParams,
  PageParams,
  PartialConsult,
  TopDep
} from '@/types/consult'
import type { Patient } from '@/types/user'
import { request } from '@/utils/request'

// 查詢文章列表
export const getKnowledgePage = (params: KnowledgeParams) => {
  return request<KnowledgePage>('patient/home/knowledge', 'get', params)
}

// 查詢醫生列表
export const getDoctorPage = (params: PageParams) => {
  return request<DoctorPage>('home/page/doc', 'get', params)
}

// 關注或取消關注
export const followOrUnfollow = (id: string, type: FollowType = 'doc') => {
  return request('like', 'post', { id, type })
}

// 取得所有主課室
export const getAllDep = () => {
  return request<TopDep[]>('dep/all')
}

// 上傳圖片
export const uploadImage = (file: File) => {
  const fd = new FormData()
  fd.append('file', file)
  return request<Image>('upload', 'post', fd)
}

// 取得問診訂單預付款資訊
export const getConsultOrderPre = (params: ConsultOrderPreParams) => {
  return request<ConsultOrderPreData>(
    'patient/consult/order/pre',
    'get',
    params
  )
}

// 取得患者資料
export const getPatientDetail = (id: string) => {
  return request<Patient>(`patient/info/${id}`)
}

// 建立訂單
export const creatConsultOrder = (data: PartialConsult) => {
  return request<{ id: string }>('patient/consult/order', 'post', data)
}

// 取得付款網址，微信：0 支付寶：1
export const getConsultOrderPayUrl = (data: {
  paymentMethod: 0 | 1
  orderId: string
  payCallback: string
}) => {
  return request<{ payUrl: string }>('patient/consult/pay', 'post', data)
}
// 支付寶帳密：scobys4865@sandbox.com 111111

// 取得訂單資料
export const getConsultOrderDetail = (orderId: string) => {
  return request<ConsultOrderItem>('patient/consult/order/detail', 'get', {
    orderId
  })
}

// 取得未讀訊息數
export const getUnreadMessageCount = () => {
  return request<number>('patient/message/unRead/all')
}

// 取得處方
export const getPrescriptionPic = (id: string) => {
  return request<{ url: string }>(`patient/consult/prescription/${id}`)
}

// 評價問診訂單
export const evaluateConsultOrder = (data: {
  docId: string
  orderId: string
  score: number
  content: string
  anonymousFlag: 0 | 1
}) => {
  return request<{ id: string }>('patient/order/evaluate', 'post', data)
}

// 取得問診訂單列表
export const getConsultList = (params: ConsultOrderListParams) => {
  return request<ConsultOrderPage>('patient/consult/order/list', 'get', params)
}

// 取消訂單
export const cancelOrder = (id: string) => {
  return request(`patient/order/cancel/${id}`, 'put')
}

// 刪除訂單
export const deleteOrder = (id: string) => {
  return request(`patient/order/${id}`, 'delete')
}
