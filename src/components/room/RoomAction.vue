<template>
  <div class="room-action">
    <van-field
      type="text"
      class="input"
      :border="false"
      placeholder="請輸入訊息"
      autocomplete="off"
      :disabled="disabled"
      v-model="text"
      @keyup.enter="sendText"
    ></van-field>
    <van-uploader
      :preview-image="false"
      :disabled="disabled"
      :after-read="sendImage"
    >
      <svg-icon name="consult-img" />
    </van-uploader>
  </div>
</template>

<script lang="ts" setup>
import { uploadImage } from '@/services/consult'
import type { Image } from '@/types/consult'
import { showLoadingToast, type UploaderAfterRead } from 'vant'
import { ref } from 'vue'

// 定義 props
defineProps<{
  // 是否停用啟用輸入框
  disabled: boolean
}>()

const emit = defineEmits<{
  (e: 'send-text', text: string): void
  (e: 'send-image', img: Image): void
}>()

// 傳文字訊息
const text = ref('')
const sendText = () => {
  emit('send-text', text.value)
  text.value = ''
}

const sendImage: UploaderAfterRead = async (data) => {
  if (Array.isArray(data)) return
  if (!data.file) return
  const t = showLoadingToast({ message: '正在上傳中', duration: 0 })
  const res = await uploadImage(data.file)
  emit('send-image', res.data)
  t.close()
}
</script>

<style scoped lang="scss">
.room-action {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 60px;
  background-color: #fff;
  display: flex;
  align-items: center;
  padding: 0 16px;
  z-index: 1;
  box-sizing: border-box;
  .input {
    background-color: var(--cp-bg);
    border: none;
    border-radius: 25px;
    margin-right: 10px;
    padding: 8px 15px;
  }
  .svg-icon {
    width: 24px;
    height: 24px;
  }
}
</style>
