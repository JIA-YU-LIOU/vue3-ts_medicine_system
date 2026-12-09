<template>
  <div class="consult-list">
    <van-list
      v-model:loading="loading"
      :finished="finished"
      @load="onLoad"
      finished-text="沒有更多了"
    >
      <consult-item
        v-for="item in list"
        :key="item.id"
        :item="item"
        @on-delete="onDelete(item.id)"
      />
    </van-list>
  </div>
</template>

<script lang="ts" setup>
import type { ConsultType } from '@/enum'
import { getConsultList } from '@/services/consult'
import type { ConsultOrderItem, ConsultOrderListParams } from '@/types/consult'
import { onMounted, ref } from 'vue'

// 定義 props
const props = defineProps<{
  type: ConsultType
}>()

// 查詢參數
const params = ref<ConsultOrderListParams>({
  current: 1,
  pageSize: 5,
  type: props.type
})
// 訂單列表
const list = ref<ConsultOrderItem[]>([])
// 載入狀態
const loading = ref(false)
const finished = ref(false)
// 加載訂單列表
const onLoad = async () => {
  loading.value = true
  const res = await getConsultList(params.value)
  list.value.push(...res.data.rows)
  if (params.value.current < res.data.pageTotal) {
    params.value.current++
  } else {
    finished.value = true
  }
  loading.value = false
}
// 刪除訂單
const onDelete = (id: string) => {
  list.value = list.value.filter((item) => item.id !== id)
  if (!list.value.length) onLoad()
}
onMounted(onLoad)
</script>

<style scoped lang="scss">
.consult-list {
  padding: 10px 15px;
}
</style>
