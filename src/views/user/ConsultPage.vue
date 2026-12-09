<template>
  <div class="consult-page">
    <nav-bar title="問診記錄" />
    <van-tabs sticky>
      <van-tab title="即時問診"
        ><consult-list :type="ConsultType.Fast"
      /></van-tab>
      <van-tab title="找醫生"
        ><consult-list :type="ConsultType.Doctor"
      /></van-tab>
      <van-tab title="開藥問診"
        ><consult-list :type="ConsultType.Medication"
      /></van-tab>
    </van-tabs>
  </div>
</template>

<script lang="ts" setup>
import { ConsultType } from '@/enum'
</script>

<style scoped lang="scss">
.consult-page {
  padding-top: 46px;
  background-color: var(--cp-bg);
  min-height: calc(100vh - 46px);
}
</style>
