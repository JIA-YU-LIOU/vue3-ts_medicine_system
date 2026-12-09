<template>
  <div class="evaluate-card" v-if="evaluateDoc">
    <p class="title">醫生服務評價</p>
    <p class="desc">我們會更加努力提升服務品質</p>
    <van-rate
      :modelValue="evaluateDoc.score"
      size="7vw"
      gutter="3vw"
      color="#FADB14"
      void-icon="star"
      void-color="rgba(0,0,0,0.04)"
    />
  </div>
  <div class="evaluate-card" v-else>
    <p class="title">感謝您的評價</p>
    <p class="desc">本次線上問診服務您還滿意嗎？</p>
    <van-rate
      size="7vw"
      gutter="3vw"
      color="#FADB14"
      void-icon="star"
      void-color="rgba(0,0,0,0.04)"
      v-model="score"
    />
    <van-field
      type="textarea"
      maxlength="150"
      show-word-limit
      rows="3"
      placeholder="請描述您對醫生的評價或看診過程中遇到的問題"
      v-model="content"
    ></van-field>
    <div class="footer">
      <van-checkbox v-model="anonymousFlag">匿名評價</van-checkbox>
      <van-button
        :class="{ disabled }"
        type="primary"
        size="small"
        round
        @click="onSubmit"
      >
        送出評價
      </van-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { evaluateConsultOrder } from '@/services/consult'
import type { ConsultOrderItem } from '@/types/consult'
import type { EvaluateDoc } from '@/types/room'
import { showToast } from 'vant'
import { computed, inject, ref, type Ref } from 'vue'

// 定義 props
defineProps<{
  evaluateDoc?: EvaluateDoc
}>()
// 評分
const score = ref(0)
// 是否匿名
const anonymousFlag = ref(false)
// 評分內容
const content = ref('')
// 按鈕停用/啟用
const disabled = computed(() => !score.value || !content.value)
// 注入訂單資料
const consult = inject<Ref<ConsultOrderItem>>('consult')
// 注入修改評分
const completeEva = inject<(score: number) => void>('completeEva')

// 送出評分
const onSubmit = async () => {
  if (!score.value) return showToast('請填寫評分！')
  if (!content.value) return showToast('請填寫評分內容！')
  if (!consult?.value) return showToast('未找到訂單！')
  if (consult.value.docInfo) {
    await evaluateConsultOrder({
      docId: consult?.value.docInfo?.id,
      orderId: consult?.value.id,
      score: score.value,
      content: content.value,
      anonymousFlag: anonymousFlag.value ? 1 : 0
    })
    completeEva?.(score.value)
  }
}
</script>

<style scoped lang="scss">
.evaluate-card {
  width: 100%;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  text-align: center;
  padding: 15px;
  .title {
    font-size: 15px;
    margin-bottom: 5px;
  }
  .desc {
    font-size: 12px;
    margin-bottom: 15px;
    color: var(--cp-tip);
  }
  .van-field {
    background-color: var(--cp-bg);
    margin: 15px 0;
    border-radius: 8px;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    :deep() {
      .van-checkbox {
        .van-icon {
          font-size: 12px;
        }
        &__label {
          font-size: 12px;
          color: var(--cp-tip);
        }
        height: 16px;
      }
      .van-button {
        padding: 0 16px;
        &.disabled {
          opacity: 1;
          background: #fafafa;
          color: #d9dbde;
          border: #fafafa;
        }
      }
    }
  }
}
</style>
