<template>
  <div class="order-list">
    <van-list
      v-model:loading="loading"
      :finished="finished"
      @load="onLoad"
      finished-text="沒有更多了"
    >
      <order-item v-for="item in list" :key="item.id" :item="item" />
    </van-list>
  </div>
</template>

<script lang="ts" setup>
import { OrderType } from '@/enum'

const props = defineProps<{
  type: OrderType
}>()
import { getMedicalOrderList } from '@/services/order'
import type { MedicalOrderItem, MedicalOrderListParams } from '@/types/order'
import { onMounted, ref } from 'vue'

// 查詢參數
const params = ref<MedicalOrderListParams>({
  current: 1,
  pageSize: 5,
  status: props.type
})
// 訂單列表
const list = ref<MedicalOrderItem[]>([])
// 載入狀態
const loading = ref(false)
const finished = ref(false)
// 加載訂單列表
const onLoad = async () => {
  loading.value = true
  const res = await getMedicalOrderList(params.value)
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
.order-list {
  padding: 10px 15px;
}
</style>
