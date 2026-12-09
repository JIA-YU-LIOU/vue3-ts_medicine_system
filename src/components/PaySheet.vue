<template>
  <van-action-sheet
    :show="show"
    title="選擇付款方式"
    :close-on-popstate="false"
    :closeable="false"
    :before-close="onClose"
    @update:show="emit('update:show', $event)"
  >
    <div class="pay-type">
      <p class="amount">￥{{ actualPayment.toFixed(2) }} 元</p>
      <van-cell-group>
        <van-cell title="微信付款" @click="paymentMethod = 0">
          <template #icon><svg-icon name="consult-wechat" /></template>
          <template #extra
            ><van-checkbox :checked="paymentMethod == 0"
          /></template>
        </van-cell>
        <van-cell title="支付寶付款" @click="paymentMethod = 1">
          <template #icon><svg-icon name="consult-alipay" /></template>
          <template #extra
            ><van-checkbox :checked="paymentMethod == 1"
          /></template>
        </van-cell>
      </van-cell-group>
      <div class="btn">
        <van-button @click="pay" type="primary" round block
          >立即支付</van-button
        >
      </div>
    </div>
  </van-action-sheet>
</template>

<script lang="ts" setup>
import { getConsultOrderPayUrl } from '@/services/consult'
import { showLoadingToast, showToast } from 'vant'
import { ref } from 'vue'

// 定義 props
const props = defineProps<{
  orderId: string
  show: boolean
  actualPayment: number
  onClose?: () => void
  payCallback: string
}>()

// 定義事件
const emit = defineEmits<{
  (e: 'update:show', val: boolean): void
}>()

// 付款方式
const paymentMethod = ref<0 | 1>()

// 付款
const pay = async () => {
  if (paymentMethod.value === undefined) return showToast('請選擇付款方式！')
  showLoadingToast({ message: '跳轉付款頁', duration: 0 })
  const res = await getConsultOrderPayUrl({
    orderId: props.orderId,
    paymentMethod: paymentMethod.value,
    payCallback: import.meta.env.VITE_BASE_CALLBACK + props.payCallback
  })
  window.location.href = res.data.payUrl
}
</script>

<style scoped lang="scss">
.pay-type {
  .amount {
    padding: 20px;
    text-align: center;
    font-size: 16px;
    font-weight: bold;
  }
  .btn {
    padding: 15px;
  }
  .van-cell {
    align-items: center;
    .svg-icon {
      margin-right: 10px;
      font-size: 18px;
    }
    .van-checkbox :deep(.van-checkbox__icon) {
      font-size: 16px;
    }
  }
}
</style>
