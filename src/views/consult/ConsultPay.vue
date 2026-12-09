<template>
  <div class="consult-pay-page" v-if="payInfo && patient">
    <nav-bar title="付款" />
    <div class="pay-info">
      <p class="tit">圖文問診 {{ payInfo.payment }} 元</p>
      <img class="img" src="@/assets/images/avatar-doctor.svg" />
      <p class="desc">
        <span>即時問診</span>
        <span>自動分配醫生</span>
      </p>
    </div>
    <van-cell-group>
      <van-cell title="優惠券" :value="payInfo.couponDeduction" />
      <van-cell title="點數折抵" :value="payInfo.pointDeduction" />
      <van-cell
        title="折抵後金額"
        :value="`${payInfo.actualPayment} 元`"
        class="pay-price"
      />
    </van-cell-group>
    <div class="pay-space"></div>
    <van-cell-group>
      <van-cell
        title="患者資料"
        :value="`${patient.name} | ${patient.genderValue} | ${patient.age} 歲`"
      ></van-cell>
      <van-cell title="病情描述" :label="store.consult.illnessDesc"></van-cell>
    </van-cell-group>
    <div class="pay-space"></div>
    <van-cell-group v-if="agree">
      <van-cell class="pay-default">
        <template #title>
          <p>請選擇支付寶付款</p>
        </template>
        <template #value>
          <p>支付寶信箱：scobys4865@sandbox.com</p>
          <p>支付寶密碼：111111</p>
          <p>支付密碼：111111</p>
        </template>
      </van-cell>
    </van-cell-group>
    <div class="pay-schema">
      <van-checkbox v-model="agree"
        >我已同意 <span class="text">付款協議</span></van-checkbox
      >
    </div>
    <van-submit-bar
      :price="payInfo.actualPayment * 100"
      button-type="primary"
      button-text="立即支付"
      text-align="left"
      @click="submit"
      :loading="loading"
    />
    <pay-sheet
      v-model:show="show"
      :order-id="orderId"
      :actual-payment="payInfo.actualPayment"
      :onClose="onClose"
      :pay-callback="`/room`"
    />
  </div>
  <div class="consult-pay-page" v-else>
    <nav-bar title="付款" />
    <van-skeleton title :row="10" style="margin-top: 18px" />
  </div>
</template>

<script lang="ts" setup>
import {
  creatConsultOrder,
  getConsultOrderPre,
  getPatientDetail
} from '@/services/consult'
import { useConsultStore } from '@/stores'
import type { ConsultOrderPreData, PartialConsult } from '@/types/consult'
import type { Patient } from '@/types/user'
import { showConfirmDialog, showDialog, showToast } from 'vant'
import { onMounted, ref } from 'vue'
import { onBeforeRouteLeave, useRouter } from 'vue-router'

// 預付款資訊
const payInfo = ref<ConsultOrderPreData>()
const store = useConsultStore()
// 取得預付款資訊
const loadData = async () => {
  const res = await getConsultOrderPre({
    type: store.consult.type,
    illnessType: store.consult.illnessType
  })
  payInfo.value = res.data
  store.setCoupon(res.data.couponId)
}
// 患者資訊
const patient = ref<Patient>()
// 取得患者資訊
const loadPatient = async () => {
  if (!store.consult.patientId) return
  const res = await getPatientDetail(store.consult.patientId)
  patient.value = res.data
}

// 付款條款同意狀態
const agree = ref(false)
// 面板顯示狀態
const show = ref(false)
// 按鈕停用/啟用
const loading = ref(false)
// 訂單編號
const orderId = ref('')
// 送出訂單
const submit = async () => {
  if (!agree.value) return showToast('請勾選付款協議')
  loading.value = true
  const res = await creatConsultOrder(store.consult)
  orderId.value = res.data.id
  loading.value = false
  store.clear()
  show.value = true
}

// 已成立訂單不能跳轉頁面
onBeforeRouteLeave(() => {
  if (orderId.value) return false
})

// 關閉付款視窗
const router = useRouter()
const onClose = () => {
  return showConfirmDialog({
    title: '關閉確認',
    message: '取消付款將無法獲得醫生回覆，確定要關閉？',
    confirmButtonText: '繼續結帳',
    cancelButtonText: '取消付款',
    closeOnPopstate: false
  })
    .then(() => {
      return false
    })
    .catch(() => {
      orderId.value = ''
      router.push('/user/consult/')
      return true
    })
}

// 問診記錄所有 key 的字面量型別
type Key = keyof PartialConsult
onMounted(() => {
  // 檢查問診訂單是否有位定義的欄位
  const validKeys: Key[] = [
    'type',
    'illnessType',
    'depId',
    'illnessDesc',
    'illnessTime',
    'consultFlag',
    'patientId'
  ]
  const valid = validKeys.every((key) => store.consult[key] !== undefined)
  if (!valid) {
    showDialog({
      title: '錯誤提示',
      message: '資料填寫不完整，如有未付款的訂單可在問診記錄繼續付款！',
      closeOnPopstate: false,
      confirmButtonText: '確認'
    }).then(() => {
      router.push('/')
    })
  }
  loadData()
  loadPatient()
})
</script>

<style scoped lang="scss">
.consult-pay-page {
  padding: 46px 0 50px 0;
  .pay-info {
    display: flex;
    padding: 15px;
    flex-wrap: wrap;
    align-items: center;
    .tit {
      width: 100%;
      font-size: 16px;
      margin-bottom: 10px;
    }
    .img {
      margin-right: 10px;
      width: 38px;
      height: 38px;
      border-radius: 4px;
      overflow: hidden;
    }
    .desc {
      flex: 1;
      > span {
        display: block;
        color: var(--cp-tag);
        &:first-child {
          font-size: 16px;
          color: var(--cp-text2);
        }
      }
    }
  }
  .pay-price {
    ::v-deep() {
      .vam-cell__title {
        font-size: 16px;
      }
      .van-cell__value {
        font-size: 16px;
        color: var(--cp-price);
      }
    }
  }
  .pay-space {
    height: 12px;
    background-color: var(--cp-bg);
  }
  .pay-schema {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    .text {
      color: var(--cp-primary);
    }
  }
  ::v-deep() {
    .van-submit-bar__button {
      font-weight: normal;
      width: 160px;
    }
  }
}
.pay-default {
  flex-direction: column;
}
</style>
