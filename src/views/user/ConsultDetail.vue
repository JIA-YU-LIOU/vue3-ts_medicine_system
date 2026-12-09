<template>
  <div class="consult-detail-page" v-if="item">
    <nav-bar title="問診詳情" />
    <div class="detail-head">
      <div class="text">
        <h3>圖文問診 {{ item.payment }} 元</h3>
        <span
          class="sta"
          :class="{
            orange: item.status === OrderType.ConsultPay,
            green: item.status === OrderType.ConsultChat
          }"
          >{{ item.statusValue }}</span
        >
        <p class="tip">服務醫生資訊</p>
      </div>
      <div class="card">
        <img class="avatar" src="@/assets/images/avatar-doctor.svg" alt="" />
        <p class="doc">
          <span>即時問診</span>
          <span>{{ item.docInfo?.name || '暫未接診' }}</span>
        </p>
        <van-icon name="arrow" />
      </div>
    </div>
    <div class="detail-patient">
      <van-cell-group :border="false">
        <van-cell
          title="患者資料"
          :value="`${item.patientInfo.name} | ${item.patientInfo.genderValue} | ${item.patientInfo.age}歲`"
        />
        <van-cell title="患病時長" :value="getIllnessTText(item.illnessTime)" />
        <van-cell
          title="就診情況"
          :value="getConsultFTimeText(item.consultFlag)"
        />
        <van-cell title="病情描述" :label="item.illnessDesc" />
      </van-cell-group>
    </div>
    <div class="detail-order">
      <h3>訂單資料</h3>
      <van-cell-group :border="false">
        <van-cell title="電單編號">
          <template #value>
            <span class="copy" @click="onCopy">複製</span>
            {{ item.orderNo }}
          </template>
        </van-cell>
        <van-cell title="建立時間" :value="item.createTime" />
        <van-cell title="應付金額" :value="`￥${item.payment}`" />
        <van-cell title="優惠券" :value="`-￥${item.couponDeduction}`" />
        <van-cell title="積分折抵" :value="`-￥${item.pointDeduction}`" />
        <van-cell
          title="實際金額"
          :value="`￥${item.actualPayment}`"
          class="price"
        />
      </van-cell-group>
    </div>
    <div class="detail-time" v-if="item.status === OrderType.ConsultPay">
      請在
      <van-count-down :time="item.countdown * 1000" />
      內完成付款，超時訂單將取消
    </div>
    <div
      class="detail-action van-hairline--top"
      v-if="item.status === OrderType.ConsultPay"
    >
      <div class="price">
        <span>需付款</span>
        <span>￥{{ item.actualPayment.toFixed(2) }}</span>
      </div>
      <van-button
        type="default"
        round
        @click="cancelConsultOrder(item)"
        :loading="loading"
        >取消問診</van-button
      >
      <van-button
        type="primary"
        round
        :to="`/user/consult/${item.id}`"
        @click="show = true"
        >繼續支付</van-button
      >
    </div>
    <div
      class="detail-action van-hairline--top"
      v-if="item.status === OrderType.ConsultWait"
    >
      <van-button
        type="default"
        round
        @click="cancelConsultOrder(item)"
        :loading="loading"
        >取消問診</van-button
      >
      <van-button type="primary" round :to="`/room?orderId=${item.id}`"
        >繼續溝通</van-button
      >
    </div>
    <div
      class="detail-action van-hairline--top"
      v-if="item.status === OrderType.ConsultChat"
    >
      <van-button
        type="default"
        round
        v-if="item.prescriptionId"
        @click="onShowPrescription(item.prescriptionId)"
        >查看處方</van-button
      >
      <van-button type="primary" round :to="`/room?orderId=${item.id}`"
        >繼續溝通</van-button
      >
    </div>
    <div
      class="detail-action van-hairline--top"
      v-if="item.status === OrderType.ConsultComplete"
    >
      <consult-more
        :disabled="!item.prescriptionId"
        @on-delete="deleteConsultOrder(item)"
        @on-preview="onShowPrescription(item.prescriptionId)"
      />
      <van-button type="default" round :to="`/room?orderId=${item.id}`"
        >問診記錄</van-button
      >
      <van-button type="default" round v-if="item.evaluateId"
        >查看評價</van-button
      >
      <van-button type="primary" round v-else>寫評價</van-button>
    </div>
    <div
      class="detail-action van-hairline--top"
      v-if="item.status === OrderType.ConsultCancel"
    >
      <van-button
        type="default"
        round
        :loading="deleteLoading"
        @click="deleteConsultOrder(item)"
        >刪除訂單</van-button
      >
      <van-button type="primary" round to="/">諮詢其他醫生</van-button>
    </div>
    <pay-sheet
      v-model:show="show"
      :actual-payment="item.actualPayment"
      :order-id="item.id"
      :pay-callback="`/room`"
    />
  </div>
  <div class="consult-detail-page" v-else>
    <nav-bar title="問診詳情" />
    <van-skeleton title :row="4" style="margin-top: 30px" />
    <van-skeleton title :row="4" style="margin-top: 30px" />
  </div>
</template>

<script lang="ts" setup>
import {
  useCancelOrder,
  useDeleteOrder,
  useShowPrescription
} from '@/composables'
import { OrderType } from '@/enum'
import { getConsultOrderDetail } from '@/services/consult'
import type { ConsultOrderItem } from '@/types/consult'
import { getConsultFTimeText, getIllnessTText } from '@/utils/filter'
import { useClipboard } from '@vueuse/core'
import { showToast } from 'vant'
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
// 訂單詳情
const item = ref<ConsultOrderItem>()
onMounted(async () => {
  const res = await getConsultOrderDetail(route.params.id as string)
  item.value = res.data
})

// 顯示原始處方籤
const { onShowPrescription } = useShowPrescription()
// 取消訂單
const { loading, cancelConsultOrder } = useCancelOrder()
// 刪除訂單
const { deleteLoading, deleteConsultOrder } = useDeleteOrder(() => {
  router.push('/user/consult')
})
// 複製訂單編號
const { copy, isSupported } = useClipboard()
const onCopy = async () => {
  if (!isSupported) return showToast('未授權，不支援複製功能！')
  await copy(item.value?.orderNo || '')
  showToast('已複製！')
}
// 面板顯示狀態
const show = ref(false)
</script>

<style scoped lang="scss">
.consult-detail-page {
  padding: 46px 0 110px 0;
}
.detail-head {
  height: 140px;
  position: relative;
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 135px;
    background: linear-gradient(
      180deg,
      rgba(44, 181, 165, 0),
      rgba(44, 181, 165, 0.2)
    );
    border-bottom-left-radius: 150px 20px;
    border-bottom-right-radius: 150px 20px;
  }
  padding: 15px;
  .text {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding: 10px 3px;
    .sta {
      color: var(--cp-tag);
      font-weight: 500;
      font-size: 16px;
      &.green {
        color: var(--cp-primary);
      }
      &.orange {
        color: #f2994a;
      }
    }
    .tip {
      width: 100%;
      color: var(--cp-text3);
      margin-top: 5px;
    }
  }
  .card {
    height: 74px;
    background-color: #fff;
    border-radius: 8px;
    position: relative;
    display: flex;
    align-items: center;
    padding: 0 15px;
    box-shadow: 0px 0px 22px 0px rgba(229, 229, 229, 0.5);
    .avatar {
      width: 38px;
      height: 38px;
    }
    .doc {
      flex: 1;
      padding-left: 15px;
      > span {
        display: block;
        font-size: 16px;
        &:last-child {
          font-size: 13px;
          color: var(--cp-text3);
        }
      }
    }
    .van-icon {
      color: var(--cp-tip);
    }
  }
}
.detail-patient {
  &::after {
    content: '';
    display: block;
    height: 12px;
    background-color: var(--cp-bg);
  }
}
.detail-order {
  > h3 {
    padding: 10px 18px;
    font-weight: normal;
  }
  .copy {
    padding: 2px 10px;
    border: 1px solid var(--cp-primary);
    background-color: var(--cp-plain);
    color: var(--cp-primary);
    font-size: 12px;
    border-radius: 12px;
    margin-right: 10px;
  }
  :deep(.van-cell__title) {
    width: 70px;
    flex: none;
  }
  .price :deep(.van-cell__value) {
    font-size: 16px;
    color: var(--cp-price);
  }
}
.detail-action {
  height: 65px;
  width: 100%;
  position: fixed;
  left: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  background-color: #fff;
  justify-content: flex-end;
  padding: 0 15px;
  box-sizing: border-box;
  .price {
    flex: 1;
    > span:last-child {
      font-size: 18px;
      color: var(--cp-price);
      padding-left: 5px;
    }
  }
  .van-button {
    margin-left: 10px;
    padding-left: 17px;
    padding-right: 17px;
  }
  :deep(.van-button--default) {
    background-color: var(--cp-bg);
    color: var(--cp-text3);
  }
}
.van-cell {
  padding-left: 18px;
  padding-right: 18px;
}
.detail-time {
  position: fixed;
  left: 0;
  bottom: 65px;
  width: 100%;
  height: 44px;
  background-color: #fff7eb;
  text-align: center;
  line-height: 44px;
  font-size: 13px;
  color: #f2994a;
  .van-count-down {
    display: inline;
    color: #f2994a;
  }
}
</style>
