<template>
  <div class="address-page">
    <nav-bar title="地址管理" />
    <div class="address-list">
      <div class="address-item" v-for="item in list" :key="item.id">
        <div class="info">
          <span class="name">收件人：{{ item.receiver }}</span>
          <span>{{
            item.province + item.city + item.county + item.addressDetail
          }}</span>
        </div>
        <div class="icon">
          <svg-icon name="user-edit" />
        </div>
        <div class="tag" v-if="item.isDefault === 1">默認</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import SvgIcon from '@/components/SvgIcon.vue'
import { createDefaultAddress, getAddressList } from '@/services/order'
import type { AddressItem } from '@/types/order'
import { onMounted, ref } from 'vue'

// 地址列表
const list = ref<AddressItem[]>([])
// 取得病患列表
const loadList = async () => {
  let res = await getAddressList()
  if (!res.data.length) {
    await createDefaultAddress()
    res = await getAddressList()
  }
  list.value = res.data
}
onMounted(() => loadList())
</script>

<style scoped lang="scss">
.address-page {
  padding: 46px 0 80px;
}
.address-list {
  padding: 15px;
}
.address-item {
  display: flex;
  align-items: center;
  padding: 15px;
  background-color: var(--cp-bg);
  border-radius: 8px;
  margin-bottom: 15px;
  position: relative;
  border: 1px solid var(--cp-bg);
  transition: all 0.3s;
  overflow: hidden;
  .info {
    display: flex;
    flex-wrap: wrap;
    flex: 1;
    span {
      color: var(--cp-tip);
      margin-right: 20px;
      line-height: 30px;
      &.name {
        font-size: 16px;
        color: var(--cp-text1);
        width: calc(100% - 60px);
        margin-right: 0;
      }
    }
  }
  .icon {
    color: var(--cp-tag);
    width: 20px;
    text-align: center;
  }
  .tag {
    position: absolute;
    right: 60px;
    top: 21px;
    width: 30px;
    height: 16px;
    font-size: 10px;
    color: #fff;
    background-color: var(--cp-primary);
    border-radius: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
