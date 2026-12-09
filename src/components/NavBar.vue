<template>
  <van-nav-bar
    fixed
    left-arrow
    @click-left="onClickLeft"
    :title="title"
    :right-text="rightText"
    @click-right="onClickRight"
  ></van-nav-bar>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

// 定義 props 設置 title、文字和自訂函數
const props = defineProps<{
  title?: string
  rightText?: string
  back?: () => void
}>()
// 定義 emit
const emit = defineEmits<{
  // 點擊右側文字
  (e: 'click-right'): void
}>()
const onClickRight = () => {
  emit('click-right')
}
const router = useRouter()
// 返回上一頁，沒有記錄回首頁；父層有自訂函數使用自訂函數
const onClickLeft = () => {
  if (props.back) return props.back()
  if (history.state?.back) {
    router.back()
  } else {
    router.push('/')
  }
}
</script>

<style scoped lang="scss">
:deep() {
  .van-nav-bar {
    &__arrow {
      color: var(--cp-text1);
      font-size: 18px;
    }
    &__title {
      font-size: 15px;
    }
  }
}
</style>
