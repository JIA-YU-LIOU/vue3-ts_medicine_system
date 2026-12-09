<template>
  <div class="room-status">
    <div class="wait" v-if="status === OrderType.ConsultWait">
      <a target="_blank" href="https://consult-doc-client.itheima.net/grab"
        >醫生點我接診 (輸入網址的orderId)</a
      >
    </div>
    <div class="chat" v-if="status === OrderType.ConsultChat">
      <span>諮詢中</span>
      <span
        >剩餘時間：<van-count-down v-if="countdown" :time="countdown * 1000"
      /></span>
    </div>
    <div
      class="end"
      v-if="
        status === OrderType.ConsultComplete ||
        status === OrderType.ConsultCancel
      "
    >
      <van-icon name="passed" /> 已結束
    </div>
  </div>
</template>

<script lang="ts" setup>
import { OrderType } from '@/enum'

// 定義 props
defineProps<{
  // 問診狀態
  status?: OrderType
  // 問診倒數計時
  countdown?: number
}>()
</script>

<style scoped lang="scss">
.room-status {
  position: fixed;
  left: 0;
  top: 46px;
  height: 44px;
  width: 100%;
  background-color: #fff;
  font-size: 13px;
  z-index: 1;
  .wait {
    padding: 0 15px;
    background-color: var(--cp-plain);
    height: 100%;
    line-height: 44px;
    text-align: center;
    color: var(--cp-primary);
  }
  .chat {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 15px;
    span {
      &:first-child {
        color: var(--cp-primary);
      }
      &:last-child {
        color: var(--cp-text2);
        width: 130px;
        .van-count-down {
          display: inline;
        }
      }
    }
  }
  .end {
    display: flex;
    align-items: center;
    height: 44px;
    padding: 0 15px;
    font-weight: 500;
    .van-icon {
      font-size: 14px;
      margin-right: 4px;
      position: relative;
      top: 1px;
    }
  }
}
</style>
