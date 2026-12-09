<template>
  <div class="room-page">
    <nav-bar title="問診室" />
    <room-status :status="consult?.status" :countdown="consult?.countdown" />
    <van-pull-refresh v-model="loading" @refresh="onRefresh">
      <room-message v-for="item in list" :key="item.id" :item="item" />
    </van-pull-refresh>
    <room-action
      :disabled="consult?.status !== OrderType.ConsultChat"
      @send-text="onSendText"
      @send-image="onSendImage"
    />
  </div>
</template>

<script lang="ts" setup>
import { MsgType, OrderType } from '@/enum'
import { useUserStore } from '@/stores'
import type { Message, TimeMessages } from '@/types/room'
import { io, Socket } from 'socket.io-client'
import { nextTick, onMounted, onUnmounted, provide, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getConsultOrderDetail } from '@/services/consult'
import type { ConsultOrderItem, Image } from '@/types/consult'
import dayjs from 'dayjs'
import { showToast } from 'vant'
const store = useUserStore()
const route = useRoute()
// 訊息列表
const list = ref<Message[]>([])
const consult = ref<ConsultOrderItem>()
// 取得訂單資料
const loadConsult = async () => {
  const res = await getConsultOrderDetail(route.query.orderId as string)
  consult.value = res.data
}

// 提供訂單資料
provide('consult', consult)
// 完成評價
const completeEva = (score: number) => {
  const item = list.value.find((item) => item.msgType === MsgType.CardEvaForm)
  if (item) {
    item.msg.evaluateDoc = { score }
    item.msgType = MsgType.CardEva
  }
}
provide('completeEva', completeEva)
// 是否是第一次載入
const initialMsg = ref(true)
let socket: Socket
onMounted(() => {
  loadConsult()
  // 建立連線
  socket = io(import.meta.env.VITE_BASE_URL, {
    auth: {
      token: `Bearer ${store.user?.token}`
    },
    query: {
      orderId: route.query.orderId
    }
  })
  // 連線成功時
  socket.on('connect', () => {
    console.log('連線成功')
  })
  // 連線中斷時
  socket.on('disconnect', () => {
    console.log('中斷連線')
  })
  // 連線錯誤時
  socket.on('error', (err) => {
    console.log('發生錯誤', err)
  })
  // 獲取聊天記錄
  socket.on('chatMsgList', ({ data }: { data: TimeMessages[] }) => {
    const arr: Message[] = []
    data.forEach((item, i) => {
      // 記錄每一段聊天記錄最早的時間，獲取聊天記錄使用
      if (i === 0) time.value = item.createTime
      arr.push({
        msgType: MsgType.Notify,
        msg: {
          content: item.createTime
        },
        createTime: item.createTime,
        id: item.createTime
      })
      arr.push(...item.items)
    })
    list.value.unshift(...arr)
    loading.value = false
    if (!arr.length) return showToast('沒有更多聊天記錄了！')
    // 第一次進入滾動到最新消息
    if (initialMsg.value) {
      // 已讀
      socket.emit('updateMsgStatus', arr[arr.length - 1]?.id)
      nextTick(() => {
        window.scrollTo(0, document.body.scrollHeight)
        initialMsg.value = false
      })
    }
  })
  // 看診狀態改變時
  socket.on('statusChange', () => {
    loadConsult()
  })
  // 接收訊息
  socket.on('receiveChatMsg', async (event) => {
    // 已讀
    socket.emit('updateMsgStatus', event.id)
    list.value.push(event)
    await nextTick()
    window.scrollTo(0, document.body.scrollHeight)
  })
})
onUnmounted(() => {
  socket.close()
})
// 傳文字訊息
const onSendText = (text: string) => {
  socket.emit('sendChatMsg', {
    from: store.user?.id,
    to: consult.value?.docInfo?.id,
    msgType: MsgType.MsgText,
    msg: {
      content: text
    }
  })
}
// 傳圖片訊息
const onSendImage = (image: Image) => {
  socket.emit('sendChatMsg', {
    from: store.user?.id,
    to: consult.value?.docInfo?.id,
    msgType: MsgType.MsgImage,
    msg: {
      picture: {
        id: image.id,
        url: image.url
      }
    }
  })
}
// 載入更多聊天記錄
const loading = ref(false)
const time = ref(dayjs().format('YYYY-MM-DD HH:mm:ss'))
const onRefresh = () => {
  loading.value = true
  socket.emit('getChatMsgList', 20, time.value, consult.value?.id)
}
</script>

<style scoped lang="scss">
.room-page {
  padding-top: 90px;
  padding-bottom: 60px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: var(--cp-bg);
  .van-pull-refresh {
    width: 100%;
    min-height: calc(100vh - 150px);
  }
}
</style>
