<template>
  <div class="consult-item">
    <div class="head van-hairline--bottom">
      <img class="img" src="@/assets/images/avatar-doctor.svg" />
      <p>{{ item.docInfo?.name || '暫無醫生接診' }}</p>
      <span
        :class="{
          orange: item.status === OrderType.ConsultPay,
          green: item.status === OrderType.ConsultChat
        }"
        >{{ item.statusValue }}</span
      >
    </div>
    <div class="body" @click="$router.push(`/user/consult/${item.id}`)">
      <div class="body-row">
        <div class="body-label">病情描述</div>
        <div class="body-value">{{ item.illnessDesc }}</div>
      </div>
      <div class="body-row">
        <div class="body-label">金額</div>
        <div class="body-value">¥ {{ item.payment.toFixed(2) }}</div>
      </div>
      <div class="body-row">
        <div class="body-label">創建時間</div>
        <div class="body-value tip">{{ item.createTime }}</div>
      </div>
    </div>
    <div class="foot" v-if="item.status === OrderType.ConsultPay">
      <van-button
        class="gray"
        plain
        size="small"
        round
        :loading="loading"
        @click="cancelConsultOrder(item)"
        >取消問診</van-button
      >
      <van-button
        type="primary"
        plain
        size="small"
        round
        :to="`/user/consult/${item.id}`"
        >去支付</van-button
      >
    </div>
    <div class="foot" v-if="item.status === OrderType.ConsultWait">
      <van-button
        class="gray"
        plain
        size="small"
        round
        :loading="loading"
        @click="cancelConsultOrder(item)"
        >取消問診</van-button
      >
      <van-button
        type="primary"
        plain
        size="small"
        round
        :to="`/room?orderId=${item.id}`"
        >繼續溝通</van-button
      >
    </div>
    <div class="foot" v-if="item.status === OrderType.ConsultChat">
      <van-button
        class="gray"
        plain
        size="small"
        round
        v-if="item.prescriptionId"
        @click="onShowPrescription(item.prescriptionId)"
        >查看處方</van-button
      >
      <van-button
        type="primary"
        plain
        size="small"
        round
        :to="`/room?orderId=${item.id}`"
        >繼續溝通</van-button
      >
    </div>
    <div class="foot" v-if="item.status === OrderType.ConsultComplete">
      <consult-more
        :disabled="!item.prescriptionId"
        @on-preview="onShowPrescription(item.prescriptionId)"
        @on-delete="deleteConsultOrder(item)"
      />
      <van-button
        class="gray"
        plain
        size="small"
        round
        :to="`/room?orderId=${item.id}`"
        >問診記錄</van-button
      >
      <van-button class="gray" plain size="small" round v-if="item.evaluateId"
        >查看評價</van-button
      >
      <van-button v-else type="primary" plain size="small" round
        >寫評價</van-button
      >
    </div>
    <div class="foot" v-if="item.status === OrderType.ConsultCancel">
      <van-button
        class="gray"
        plain
        size="small"
        round
        @click="deleteConsultOrder(item)"
        :loading="deleteLoading"
        >刪除訂單</van-button
      >
      <van-button type="primary" plain size="small" round to="/"
        >諮詢其他醫生</van-button
      >
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  useCancelOrder,
  useDeleteOrder,
  useShowPrescription
} from '@/composables'
import { OrderType } from '@/enum'
import type { ConsultOrderItem } from '@/types/consult'

// 定義 props
const props = defineProps<{ item: ConsultOrderItem }>()

// 定義事件
const emit = defineEmits<{
  (e: 'on-delete', id: string): void
}>()

// 取消訂單
const { loading, cancelConsultOrder } = useCancelOrder()

// 刪除訂單
const { deleteLoading, deleteConsultOrder } = useDeleteOrder(() => {
  emit('on-delete', props.item.id)
})

// 顯示原始處方籤
const { onShowPrescription } = useShowPrescription()
</script>

<style scoped lang="scss">
.consult-item {
  border-radius: 4px;
  box-shadow: 0px 0px 22px 0px rgba(245, 245, 245, 0.1);
  background-color: #fff;
  margin-bottom: 10px;
  .head {
    display: flex;
    align-items: center;
    height: 50px;
    padding: 0 15px;
    .img {
      width: 20px;
      height: 20px;
    }
    > p {
      flex: 1;
      font-size: 15px;
      padding-left: 10px;
    }
    > span {
      color: var(--cp-tag);
      &.orange {
        color: #f2994a;
      }
      &.green {
        color: var(--cp-primary);
      }
    }
  }
  .body {
    padding: 15px 15px 8px 15px;
    .body-row {
      display: flex;
      margin-bottom: 7px;
    }
    .body-label {
      width: 62px;
      font-size: 13px;
      color: var(--cp-tip);
    }
    .body-value {
      width: 250px;
      &.tip {
        color: var(--cp-tip);
      }
    }
  }
  .foot {
    padding: 0 15px 15px 15px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    .van-button {
      margin-left: 10px;
      padding: 0 16px;
      &.gray {
        color: var(--cp-text3);
        background-color: var(--cp-bg);
      }
    }
  }
}
</style>
