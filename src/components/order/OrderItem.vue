<template>
  <div class="order-item">
    <div class="head van-hairline--bottom">
      <p>訂單編號：</p>
      <p>{{ item.orderNo }}</p>
    </div>
    <div class="body">
      <div class="body-row">
        <div class="body-label">處方清單</div>
        <div class="body-value tip" v-for="med in item.medicines" :key="med.id">
          {{ med.name }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { MedicalOrderItem } from '@/types/order'

// 定義 props
defineProps<{ item: MedicalOrderItem }>()
</script>

<style scoped lang="scss">
.order-item {
  border-radius: 4px;
  box-shadow: 0px 0px 22px 0px rgba(245, 245, 245, 0.1);
  background-color: #fff;
  margin-bottom: 10px;
  .head {
    height: 50px;
    padding: 0 15px;
    .img {
      width: 20px;
      height: 20px;
    }
    > p {
      line-height: 1.5;
      font-size: 15px;
    }
  }
  .body {
    padding: 15px 15px 8px 15px;
    .body-row {
      display: flex;
      margin-bottom: 7px;
      flex-wrap: wrap;
    }
    .body-label {
      width: 62px;
      font-size: 13px;
      color: var(--cp-tip);
    }
    .body-value {
      // width: 250px;
      &.tip {
        color: var(--cp-tip);
      }
    }
  }
  .foot {
    padding: 0 15px 15px 15px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    .van-button {
      margin-left: 10px;
      padding: 0 16px;
      &.gray {
        color: var(--cp-text3);
        background-color: var(--cp-bg);
      }
    }
  }
}
</style>
