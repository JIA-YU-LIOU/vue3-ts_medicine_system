<template>
  <!-- 病情描述 -->
  <div class="msg msg-illness" v-if="item.msgType === MsgType.CardPat">
    <div class="patient van-hairline--bottom">
      <p>
        {{ item.msg.consultRecord?.patientInfo.name }}
        {{ item.msg.consultRecord?.patientInfo.genderValue }}
        {{ item.msg.consultRecord?.patientInfo.age }} 歲
      </p>
      <p v-if="item.msg.consultRecord">
        {{ getIllnessTText(item.msg.consultRecord?.illnessTime) }} |
        {{ getConsultFTimeText(item.msg.consultRecord?.consultFlag) }}
      </p>
    </div>
    <van-row>
      <van-col span="6">病情描述</van-col>
      <van-col span="18">{{ item.msg.consultRecord?.illnessDesc }}</van-col>
      <van-col span="6">圖片</van-col>
      <van-col
        span="18"
        @click="onPreviewImage(item.msg.consultRecord?.pictures)"
        >點擊查看</van-col
      >
    </van-row>
  </div>
  <!-- 溫馨提示 -->
  <div class="msg msg-tip" v-if="item.msgType === MsgType.NotifyTip">
    <div class="content">
      <span class="green">溫馨提示：</span>
      <span>{{ item.msg.content }}</span>
    </div>
  </div>
  <!-- 通知 -->
  <div class="msg msg-tip" v-if="item.msgType === MsgType.Notify">
    <div class="content">
      <span>{{ item.msg.content }}</span>
    </div>
  </div>
  <!-- 發送文字 -->
  <div
    class="msg msg-to"
    v-if="item.msgType === MsgType.MsgText && store.user?.id === item.from"
  >
    <div class="content">
      <div class="time">{{ formatTime(item.createTime) }}</div>
      <div class="pao">{{ item.msg.content }}</div>
    </div>
    <van-image :src="item.fromAvatar" />
  </div>
  <!-- 接收文字 -->
  <div
    class="msg msg-from"
    v-if="item.msgType === MsgType.MsgText && store.user?.id !== item.from"
  >
    <van-image :src="item.fromAvatar" />
    <div class="content">
      <div class="time">{{ formatTime(item.createTime) }}</div>
      <div class="pao">{{ item.msg.content }}</div>
    </div>
  </div>
  <!-- 發送圖片 -->
  <div
    class="msg msg-to"
    v-if="item.msgType === MsgType.MsgImage && store.user?.id === item.from"
  >
    <div class="content">
      <div class="time">{{ formatTime(item.createTime) }}</div>
      <van-image fit="contain" :src="item.msg.picture.url" />
    </div>
    <van-image :src="item.fromAvatar" />
  </div>
  <!-- 接收圖片 -->
  <div
    class="msg msg-from"
    v-if="item.msgType === MsgType.MsgImage && store.user?.id !== item.from"
  >
    <van-image :src="item.fromAvatar" />
    <div class="content">
      <div class="time">{{ formatTime(item.createTime) }}</div>
      <van-image fit="contain" :src="item.msg.picture.url" />
    </div>
  </div>
  <!-- 醫生處方 -->
  <div class="msg msg-recipe" v-if="item.msgType === MsgType.CardPre">
    <div class="content" v-if="item.msg.prescription">
      <div class="head van-hairline--bottom">
        <div class="head-tit">
          <h3>電子處方</h3>
          <p @click="onShowPrescription(item.msg.prescription.id)">
            原始處方 <van-icon name="arrow"></van-icon>
          </p>
        </div>
        <p>
          {{ item.msg.prescription.name }}
          {{ item.msg.prescription.genderValue }}
          {{ item.msg.prescription.age }} 歲
          {{ item.msg.prescription.diagnosis }}
        </p>
        <p>建立時間：{{ item.msg.prescription.createTime }}</p>
      </div>
      <div class="body">
        <div
          class="body-item"
          v-for="med in item.msg.prescription.medicines"
          :key="med.id"
        >
          <div class="durg">
            <p>{{ med.specs }}</p>
            <p>{{ med.usageDosag }}</p>
          </div>
          <div class="num">{{ med.quantity }}</div>
        </div>
      </div>
      <div class="foot">
        <span @click="buy(item.msg.prescription)">購買藥品</span>
      </div>
    </div>
  </div>
  <!-- 評價 -->
  <div
    class="msg msg-comment"
    v-if="
      item.msgType === MsgType.CardEva || item.msgType === MsgType.CardEvaForm
    "
  >
    <evaluate-card :evaluateDoc="item.msg.evaluateDoc" />
  </div>
  <!-- 通知-結束 -->
  <div
    class="msg msg-tip msg-tip-cancel"
    v-if="item.msgType === MsgType.NotifyCancel"
  >
    <div class="content">
      <span>{{ item.msg.content }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useShowPrescription } from '@/composables'
import { MsgType, PrescriptionStatus } from '@/enum'
import { useUserStore } from '@/stores'
import type { Image } from '@/types/consult'
import type { Message, Prescription } from '@/types/room'
import { getConsultFTimeText, getIllnessTText } from '@/utils/filter'
import dayjs from 'dayjs'
import { showImagePreview, showToast } from 'vant'
import { useRouter } from 'vue-router'

// 定義 props
defineProps<{ item: Message }>()

// 查看圖片
const onPreviewImage = (images?: Image[]) => {
  if (images && images.length) showImagePreview(images.map((item) => item.url))
  else showToast('暫無圖片')
}

// 格式化時間
const store = useUserStore()
const formatTime = (time: string) => dayjs(time).format('HH:mm')

// 顯示原始處方籤
const { onShowPrescription } = useShowPrescription()

// 購買藥品
const router = useRouter()
const buy = (pre?: Prescription) => {
  // 沒有處方
  if (!pre) return
  // 處方失效
  if (pre.status === PrescriptionStatus.Invalid) {
    return showToast('處方已失效！')
  }
  // 沒有生成藥品訂單
  if (pre.status === PrescriptionStatus.NotPayment && !pre.orderId) {
    return router.push(`/order/pay?id=${pre.id}`)
  }
  // 已生成藥品訂單
  router.push(`/order/${pre.orderId}`)
}
</script>

<style scoped lang="scss">
@use '@/assets/styles/room' as *;
</style>
