<template>
  <div class="consult-fast-page">
    <nav-bar
      title="即時問診"
      right-text="問診記錄"
      @click-right="$router.push('/user/consult')"
    ></nav-bar>
    <div class="fast-logo">
      <img class="img" src="@/assets/images/consult-fast.png" alt="" />
      <p class="text"><span>20s</span> 快速匹配專業醫生</p>
    </div>
    <div class="fast-type">
      <router-link
        to="/consult/dep"
        class="item"
        @click="store.setIllnessType(1)"
      >
        <svg-icon class="pic" name="consult-doctor"></svg-icon>
        <div class="info">
          <p>醫學中心圖文問診</p>
          <p>醫學中心主治及以上級別醫生</p>
        </div>
        <van-icon name="arrow"></van-icon>
      </router-link>
      <router-link
        to="/consult/dep"
        class="item"
        @click="store.setIllnessType(0)"
      >
        <svg-icon class="pic" name="consult-message"></svg-icon>
        <div class="info">
          <p>普通圖文問診</p>
          <p>區域醫院及以上級別醫生</p>
        </div>
        <van-icon name="arrow"></van-icon>
      </router-link>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useConsultStore } from '@/stores'

const store = useConsultStore()
</script>

<style scoped lang="scss">
.consult-fast-page {
  padding-top: 46px;
  .fast-logo {
    padding: 30px 0;
    text-align: center;
    .img {
      width: 240px;
    }
    .text {
      font-size: 16px;
      margin-top: 10px;
      > span {
        color: var(--cp-primary);
      }
    }
  }
  .fast-type {
    padding: 15px;
    .item {
      display: flex;
      padding: 16px;
      border-radius: 4px;
      align-items: center;
      margin-bottom: 16px;
      border: 0.5px solid var(--cp-line);
    }
    .pic {
      width: 40px;
      height: 40px;
    }
    .info {
      margin-left: 12px;
      flex: 1;
      > p:first-child {
        font-size: 16px;
        color: var(--cp-text1);
        margin-bottom: 4px;
      }
      > p:last-child {
        font-size: 13px;
        color: var(--cp-tag);
      }
    }
    .van-icon {
      color: var(--cp-tip);
    }
  }
}
</style>
