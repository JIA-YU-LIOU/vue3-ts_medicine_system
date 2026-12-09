<template>
  <div class="radio-btn">
    <a
      class="item"
      :class="{ active: modelValue === option.value }"
      href="javascript:;"
      v-for="option in options"
      :key="option.value"
      @click="emit('update:modelValue', option.value)"
      >{{ option.label }}
    </a>
  </div>
</template>

<script lang="ts" setup>
// 定義 props 設置選項和選中的值
defineProps<{
  options?: { label: string; value: number | string }[]
  modelValue?: number | string
}>()
// 定義 emit 傳遞選中的值
const emit = defineEmits<{
  (e: 'update:modelValue', value: number | string): void
}>()
</script>

<style scoped lang="scss">
.radio-btn {
  display: flex;
  flex-wrap: wrap;
  .item {
    height: 32px;
    min-width: 60px;
    line-height: 30px;
    padding: 0 14px;
    text-align: center;
    border: 1px solid var(--cp-bg);
    background-color: var(--cp-bg);
    margin-right: 10px;
    box-sizing: border-box;
    color: var(--cp-text2);
    margin-bottom: 10px;
    border-radius: 4px;
    transition: all 0.3s;
    &.active {
      border-color: var(--cp-primary);
      background-color: var(--cp-plain);
    }
  }
}
</style>
