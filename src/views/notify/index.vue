<template>
  <div class="notify">
    <nav-bar title="我的消息" />
    <div class="notify-list">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="沒有更多了"
      >
        <notify-item v-for="item in list" :key="item.id" :item="item" />
      </van-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { NotifyItem } from '@/types/notify'
import { ref } from 'vue'
// 消息列表
const list = ref<NotifyItem[]>([])
// 載入狀態
const loading = ref(false)
const finished = ref(true)
// 加載消息列表
// const onLoad = async () => {
//   loading.value = true
//   const res = await request<NotifyItem[]>(
//     `${import.meta.env.VITE_BASE_CALLBACK}/patient/message/sys/list`
//   )
//   list.value.push(...res.data)
//   finished.value = true
//   loading.value = false
// }

// onMounted(async () => {})
</script>

<style lang="scss" scoped>
.notify {
  padding-top: 46px;
  background-color: var(--cp-bg);
  min-height: calc(100vh - 46px);
  padding-bottom: 50px;
  .notify-list {
    padding: 10px 15px;
  }
}
</style>
