<template>
  <svg class="svg-icon">
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<script lang="ts" setup>
defineProps<{ name: string }>()
</script>

<style scoped lang="scss">
.svg-icon {
  width: 1em;
  height: 1em;
}
</style>
