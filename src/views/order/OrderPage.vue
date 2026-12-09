<template>
  <div class="order-page">
    <nav-bar title="藥品訂單" />
    <van-tabs sticky>
      <van-tab title="待支付"
        ><order-list :type="OrderType.MedicinePay"
      /></van-tab>
      <van-tab title="待發貨"
        ><order-list :type="OrderType.MedicineSend"
      /></van-tab>
      <van-tab title="待收貨"
        ><order-list :type="OrderType.MedicineTake"
      /></van-tab>
      <van-tab title="已完成"
        ><order-list :type="OrderType.MedicineComplete"
      /></van-tab>
      <van-tab title="已取消"
        ><order-list :type="OrderType.MedicineCancel"
      /></van-tab>
    </van-tabs>
  </div>
</template>

<script lang="ts" setup>
import { OrderType } from '@/enum'
</script>

<style scoped lang="scss">
.order-page {
  padding-top: 46px;
  backgrouprescriptionnd-color: var(--cp-bg);
  min-height: calc(100vh - 46px);
}
</style>
