<template>
  <div class="prescription-item">
    <div class="head van-hairline--bottom">
      <p>{{ item.name }}</p>
      <span class="orange">{{ item.status === 1 ? '未購買' : '已購買' }}</span>
    </div>
    <div class="body">
      <div class="body-row">
        <div class="body-label">訂單編號</div>
        <div class="body-value">{{ item.orderId }}</div>
      </div>
      <div class="body-row">
        <div class="body-label">病情描述</div>
        <div class="body-value">{{ item.diagnosis }}</div>
      </div>
      <div class="body-row">
        <div class="body-label">創建時間</div>
        <div class="body-value tip">{{ item.createTime }}</div>
      </div>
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
import type { Prescription } from '@/types/room'

// 定義 props
defineProps<{ item: Prescription }>()
</script>

<style scoped lang="scss">
.prescription-item {
  border-radius: 4px;
  box-shadow: 0px 0px 22px 0px rgba(245, 245, 245, 0.1);
  background-color: #fff;
  margin-bottom: 10px;
  .head {
    display: flex;
    align-items: center;
    height: 50px;
    padding: 0 15px;
    .img {
      width: 20px;
      height: 20px;
    }
    > p {
      flex: 1;
      font-size: 15px;
      padding-left: 10px;
    }
    > span {
      color: var(--cp-tag);
      &.orange {
        color: #f2994a;
      }
      &.green {
        color: var(--cp-primary);
      }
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
