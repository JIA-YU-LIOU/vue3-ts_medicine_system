<template>
  <div class="order-pay-page" v-if="orderPre && address">
    <nav-bar title="購買藥品" />
    <div class="order-address">
      <p class="area">
        <van-icon name="location" />
        <span
          >{{ address.province }}{{ address.city }}{{ address.county }}</span
        >
      </p>
      <p class="detail">{{ address.addressDetail }}</p>
      <p>
        {{ address.receiver }}
        {{ address.mobile.replace(/^(\d{3})\d+(\d{4})$/, '$1****$2') }}
      </p>
    </div>
    <div class="order-detail">
      <van-cell-group>
        <van-cell title="藥品金額" :value="`￥${orderPre.payment}`" />
        <van-cell title="運費" :value="`￥${orderPre.expressFee}`" />
        <van-cell title="優惠券" :value="`-￥${orderPre.couponDeduction}`" />
        <van-cell
          title="實際金額"
          :value="`￥${orderPre.actualPayment}`"
          class="price"
        />
      </van-cell-group>
    </div>
    <order-medical :medicines="orderPre.medicines" />
    <div class="order-tip">
      <p class="tip">
        由於藥品的特殊性，如非錯發、漏發藥品的情況，已出貨不得退換，請核對藥品資料無誤後下單。
      </p>
      <van-checkbox v-model="agree"
        >我已同意<a href="javascript:;">支持協議</a></van-checkbox
      >
    </div>
    <van-submit-bar
      :price="orderPre.actualPayment * 100"
      button-text="立即支付"
      button-type="primary"
      text-align="left"
      :loading="loading"
      @click="onSubmit"
    ></van-submit-bar>
    <pay-sheet
      :order-id="orderId"
      :show="show"
      :actual-payment="orderPre.actualPayment"
      :pay-callback="`/order/pay/result`"
    />
  </div>
  <div class="order-pay-page" v-else>
    <nav-bar title="購買藥品" />
    <van-skeleton title avatar :row="2" style="margin-top: 15px" />
    <van-skeleton title :row="4" style="margin-top: 50px" />
    <van-skeleton title :row="4" style="margin-top: 50px" />
  </div>
</template>

<script lang="ts" setup>
import {
  createDefaultAddress,
  createMedicalOrder,
  getAddressList,
  getMedicalOrderPre
} from '@/services/order'
import type { AddressItem, OrderPre } from '@/types/order'
import { showToast } from 'vant'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// 藥品訂單付款資料
const orderPre = ref<OrderPre>()
const route = useRoute()
const loadOrderPre = async () => {
  const res = await getMedicalOrderPre({
    prescriptionId: route.query.id as string
  })
  orderPre.value = res.data
}
// 默認收件地址
const address = ref<AddressItem>()
const loadAdress = async () => {
  let res = await getAddressList()
  if (!res.data.length) {
    await createDefaultAddress()
    res = await getAddressList()
  }
  if (res.data.length) {
    const defAddress = res.data.find((item) => item.isDefault === 1)
    if (defAddress) address.value = defAddress
    else address.value = res.data[0]
  }
}

// 付款
const agree = ref(false)
const loading = ref(false)
const orderId = ref('')
const show = ref(false)
const onSubmit = async () => {
  if (!agree.value) return showToast('請勾選同意！')
  if (!address.value?.id) return showToast('請選擇收件地址！')
  if (!orderPre.value?.id) return showToast('未找到處方！')
  if (!orderId.value) {
    try {
      loading.value = true
      const res = await createMedicalOrder({
        id: orderPre.value.id,
        couponId: orderPre.value.couponId,
        addressId: address.value.id
      })
      orderId.value = res.data.id
      show.value = true
    } finally {
      loading.value = false
    }
  } else {
    show.value = true
  }
}

onMounted(async () => {
  loadOrderPre()
  loadAdress()
})
</script>

<style scoped lang="scss">
:deep(.van-nav-bar) {
  background-color: var(--cp-primary);
  .van-nav-bar__arrow,
  .van-nav-bar__title {
    color: #fff;
  }
}
:deep(.van-cell) {
  .van-cell__title {
    font-size: 16px;
  }
  .van-cell__value {
    font-size: 16px;
  }
  &.price {
    .van-cell__value {
      font-size: 18px;
      color: var(--cp-price);
    }
  }
}
:deep(.van-submit-bar) {
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.1);
  .van-button {
    width: 200px;
  }
}
.order-pay-page {
  padding: 46px 0 65px;
}
.order-address {
  padding: 15px 15px 0 15px;
  background-color: #fff;
  font-size: 13px;
  .area {
    color: var(--cp-tag);
    margin-bottom: 5px;
    .van-icon-location {
      color: #ff7702;
      font-size: 14px;
    }
  }
  .detail {
    font-size: 17px;
    margin-bottom: 5px;
  }
  &::after {
    content: '';
    display: block;
    height: 12px;
    background-color: var(--cp-bg);
    margin: 0 -15px;
    margin-top: 15px;
  }
}

.order-tip {
  padding: 0 15px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 10px;
  .tip {
    font-size: 12px;
    color: var(--cp-tag);
    width: 100%;
    &::before {
      content: '*';
      color: var(--cp-price);
      font-size: 14px;
    }
    margin-bottom: 30px;
  }
  .van-checkbox {
    a {
      color: var(--cp-primary);
    }
  }
}
</style>
