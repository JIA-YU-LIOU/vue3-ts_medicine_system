<template>
  <div class="order-pay-result-page">
    <nav-bar title="藥品訂單支付結果" />
    <div class="result" v-if="order?.status === OrderType.MedicinePay">
      <van-icon name="clear" />
      <p class="price">￥ {{ order.actualPayment.toFixed(2) }}</p>
      <p class="status">付款失敗</p>
      <p class="tip">
        訂單付款失敗，可以典籍查看訂單繼續支付，如有疑問聯繫客服
      </p>
    </div>
    <div class="result" v-else>
      <van-icon name="checked" />
      <p class="price">￥ {{ order?.actualPayment.toFixed(2) }}</p>
      <p class="status">付款成功</p>
      <p class="tip">訂單付款成功，已通知藥局儘快出貨，請耐心等待</p>
    </div>
    <div class="btn">
      <van-button type="primary" :to="`/order/${order?.id}`"
        >查看訂單</van-button
      >
      <van-button :to="`/room?orderId=${order?.roomId}`">返回診室</van-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useOrderDetail } from '@/composables'
import { OrderType } from '@/enum'
import { useRoute } from 'vue-router'

// 取得藥品訂單詳情
const route = useRoute()
const { order } = useOrderDetail(route.query.orderId as string)
</script>

<style scoped lang="scss">
.order-pay-result-page {
  padding-top: 46px;
  .result {
    display: flex;
    flex-direction: column;
    align-items: center;
    .van-icon {
      font-size: 75px;
      margin-top: 60px;
    }
    .van-icon-clear {
      color: var(--cp-price);
    }
    .van-icon-checked {
      color: var(--cp-primary);
    }
    .price {
      font-size: 22px;
      margin-top: 10px;
    }
    .status {
      color: var(--cp-text3);
    }
    .tip {
      color: var(--cp-tip);
      width: 240px;
      text-align: center;
      margin-top: 20px;
    }
  }
  .btn {
    margin-top: 60px;
    display: flex;
    justify-content: center;
    .van-button--primary {
      margin-right: 20px;
    }
  }
}
</style>
