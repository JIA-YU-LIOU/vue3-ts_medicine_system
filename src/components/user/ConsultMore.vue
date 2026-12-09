<template>
  <div class="more">
    <van-popover
      v-model:show="showPopover"
      :actions="actions"
      @select="onSelect"
      placement="top-start"
    >
      <template #reference> 更多 </template>
    </van-popover>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'

// 定義 props
const props = defineProps<{
  disabled?: boolean
}>()

// 定義事件
const emit = defineEmits<{
  (e: 'on-preview'): void
  (e: 'on-delete'): void
}>()

// 更多是否顯示
const showPopover = ref(false)
// 更多選項
const actions = computed(() => [
  { text: '查看處方', disabled: props.disabled },
  { text: '刪除訂單' }
])
// 選擇 pop 的選項
const onSelect = (action: { text: string }, i: number) => {
  if (i === 0) emit('on-preview')

  if (i === 1) emit('on-delete')
}
</script>

<style scoped lang="scss">
.more {
  color: var(--cp-tag);
  flex: 1;
  font-size: 13px;
}
</style>
