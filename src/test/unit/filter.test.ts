import { IllnessTime } from '@/enum'
import { getConsultFTimeText, getIllnessTText } from '@/utils/filter'
import { expect, test } from 'vitest'

test('測試 getIllnessTText 函數', () => {
  const text = getIllnessTText(IllnessTime.Month)
  expect(text).toBe('一月內')
  const text2 = getIllnessTText(IllnessTime.Week)
  expect(text2).toBe('一周內')
})

test('測試 getConsultFTimeText 函數', () => {
  const text = getConsultFTimeText(0)
  expect(text).toBe('就診過')
  const text2 = getConsultFTimeText(1)
  expect(text2).toBe('沒就診過')
})
