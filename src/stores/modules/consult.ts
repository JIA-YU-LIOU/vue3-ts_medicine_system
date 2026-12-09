import { storageConsult } from '@/constant/constant'
import type { ConsultType } from '@/enum'
import type { ConsultIllness, PartialConsult } from '@/types/consult'
import { localCache } from '@/utils/cache'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useConsultStore = defineStore('consult', () => {
  // 問診資料
  const consult = ref<PartialConsult>({})
  // localStorage 有資料時設定 consult
  const localConsult = localCache.getCache(storageConsult)
  if (localConsult) {
    consult.value = localConsult
  }
  // 設定問診類型
  const setType = (type: ConsultType) => {
    consult.value.type = type
    localCache.setCache(storageConsult, consult.value)
  }
  // 設定即時問診類型
  const setIllnessType = (type: 0 | 1) => {
    consult.value.illnessType = type
    localCache.setCache(storageConsult, consult.value)
  }
  // 設定科室
  const setDep = (id: string) => {
    consult.value.depId = id
    localCache.setCache(storageConsult, consult.value)
  }
  // 設定病情
  const setIllness = (illness: ConsultIllness) => {
    consult.value.illnessDesc = illness.illnessDesc
    consult.value.illnessTime = illness.illnessTime
    consult.value.consultFlag = illness.consultFlag
    consult.value.pictures = illness.pictures
    localCache.setCache(storageConsult, consult.value)
  }
  // 設定病患
  const setPatient = (patientId: string) => {
    consult.value.patientId = patientId
    localCache.setCache(storageConsult, consult.value)
  }
  // 設定優惠券
  const setCoupon = (id: string) => {
    consult.value.couponId = id
    localCache.setCache(storageConsult, consult.value)
  }
  // 清除問診資料
  const clear = () => {
    consult.value = {}
    localCache.removeCache(storageConsult)
  }

  return {
    consult,
    setType,
    setIllnessType,
    setDep,
    setIllness,
    setPatient,
    setCoupon,
    clear
  }
})
