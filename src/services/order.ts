import type {
  AddressItem,
  Logistics,
  MedicalOrderListParams,
  MedicalOrderPage,
  OrderDetail,
  OrderPre
} from '@/types/order'
import { request } from '@/utils/request'

// 取得藥品訂單付款資料
export const getMedicalOrderPre = (params: { prescriptionId: string }) =>
  request<OrderPre>('patient/medicine/order/pre', 'get', params)

// 新增收件地址
export const createDefaultAddress = () =>
  request<{ id: string }>('patient/order/address', 'post', {
    receiver: '小美',
    mobile: '13211112222',
    provinceCode: '110000',
    cityCode: '110100',
    countyCode: '110114',
    addressDetail: '建材城西路金燕龍辦公樓999號',
    isDefault: '1'
  })

// 取得收件地址列表
export const getAddressList = () =>
  request<AddressItem[]>('patient/order/address')

// 根據處方新增藥品訂單
export const createMedicalOrder = (data: {
  id: string
  couponId?: string
  addressId: string
}) => request<{ id: string }>('patient/medicine/order', 'post', data)

// 取得藥品訂單列表
export const getMedicalOrderList = (params: MedicalOrderListParams) =>
  request<MedicalOrderPage>(`patient/medicine/order/mylist`, 'get', params)

// 取得藥品訂單詳情
export const getMedicalOrderDetail = (id: string) =>
  request<OrderDetail>(`patient/medicine/order/detail/${id}`)

// 取得藥品訂單物流狀態
export const getMedicalLogistics = (id: string) =>
  request<Logistics>(`patient/order/${id}/logistics`)
