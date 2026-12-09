import { expect, test } from 'vitest'
import { render } from '@testing-library/vue'
import RadioButton from '@/components/RadioButton.vue'

test('RadioButton', async () => {
  // 掛載元件
  const wrapper = render(RadioButton, {
    props: {
      options: [
        { label: '選項一', value: 1 },
        { label: '選項二', value: 2 }
      ],
      modelValue: 1
    }
  })

  // 測試元件渲染
  wrapper.getByText('選項一')
  wrapper.getByText('選項二')

  // 測試 props
  expect(wrapper.queryByText('選項一')?.classList.contains('active')).toBe(true)

  // 測試自定義事件(update:modelValue)
  wrapper.queryByText('選項二')?.click()
  expect(wrapper.emitted()['update:modelValue']).toEqual([[2]])
  // 更新 props
  await wrapper.rerender({
    modelValue: 2
  })
  expect(wrapper.queryByText('選項二')?.classList.contains('active')).toBe(true)
})
