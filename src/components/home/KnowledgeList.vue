<template>
  <div class="knowledge-list">
    <van-list
      v-model:loading="loading"
      :finished="finished"
      finished-text="沒有更多了"
      @load="onLoad"
    >
      <knowledge-card v-for="item in list" :key="item.id" :item="item" />
    </van-list>
  </div>
</template>

<script lang="ts" setup>
import { getKnowledgePage } from '@/services/consult'
import type {
  KnowledgeList,
  KnowledgeParams,
  KnowledgeType
} from '@/types/consult'
import { ref } from 'vue'
// 定義 props
const props = defineProps<{
  type: KnowledgeType
}>()
// 載入狀態
const loading = ref(false)
// 載入完成狀態
const finished = ref(false)
// 查詢參數
const params = ref<KnowledgeParams>({
  current: 1,
  pageSize: 10,
  type: props.type
})
// 文章列表
const list = ref<KnowledgeList>([])
// 載入文章
const onLoad = async () => {
  const res = await getKnowledgePage(params.value)
  list.value.push(...res.data.rows)
  if (params.value.current >= res.data.pageTotal) {
    finished.value = true
  } else {
    params.value.current++
  }
  loading.value = false
}
</script>
