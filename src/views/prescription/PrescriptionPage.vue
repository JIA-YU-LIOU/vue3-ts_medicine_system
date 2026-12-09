<template>
  <div class="prescription-page">
    <nav-bar title="我的處方" />
    <div class="prescription-list">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        @load="onLoad"
        finished-text="沒有更多了"
      >
        <prescription-item v-for="item in list" :key="item.id" :item="item" />
      </van-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { getPrescriptionOrderList } from '@/services/prescription'
import type { PageParams } from '@/types/consult'
import type { Prescription } from '@/types/room'
import { onMounted, ref } from 'vue'

// 查詢參數
const params = ref<PageParams>({
  current: 1,
  pageSize: 5
})
// 訂單列表
const list = ref<Prescription[]>([])
// 載入狀態
const loading = ref(false)
const finished = ref(false)
// 加載訂單列表
const onLoad = async () => {
  loading.value = true
  const res = await getPrescriptionOrderList(params.value)
  list.value.push(...res.data.rows)
  if (params.value.current < res.data.pageTotal) {
    params.value.current++
  } else {
    finished.value = true
  }
  loading.value = false
}
onMounted(onLoad)
</script>

<style scoped lang="scss">
.prescription-page {
  padding-top: 46px;
  background-color: var(--cp-bg);
  min-height: calc(100vh - 46px);

  .prescription-list {
    padding: 10px 15px;
  }
}
</style>
