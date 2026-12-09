<template>
  <div class="notify-item">
    <div class="head van-hairline--bottom">
      <p>{{ item.title }}</p>
    </div>
    <div class="body">
      <div class="body-row">
        <div class="body-label">建立時間</div>
        <div class="body-value">{{ item.createTime }}</div>
      </div>
      <div class="body-row">
        <div class="body-label">消息內容</div>
        <div class="body-value">{{ item.content }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { NotifyItem } from '@/types/notify'

defineProps<{
  item: NotifyItem
}>()
</script>

<style scoped lang="scss">
.notify-item {
  border-radius: 4px;
  box-shadow: 0px 0px 22px 0px rgba(245, 245, 245, 0.1);
  background-color: #fff;
  margin-bottom: 10px;
  .head {
    display: flex;
    align-items: center;
    height: 50px;
    padding: 0 15px;
    > p {
      flex: 1;
      font-size: 15px;
      padding-left: 10px;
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
}
</style>
