import { flagOptions, timeOptions } from '@/constant/constant'
import { IllnessTime } from '@/enum'

// 值轉換為標籤文字(症狀持續時間)
export const getIllnessTText = (time: IllnessTime) =>
  timeOptions.find((item) => item.value === time)?.label

// 值轉換為標籤文字(是否就診)
export const getConsultFTimeText = (flag: 0 | 1) =>
  flagOptions.find((item) => item.value === flag)?.label
