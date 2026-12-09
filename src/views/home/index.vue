<template>
  <div class="home-page">
    <div class="home-header">
      <div class="con">
        <h1>線上問診</h1>
        <div class="search">
          <svg-icon name="home-search" /> 搜尋：疾病/症狀/醫生/健康知識
        </div>
      </div>
    </div>
    <div class="home-navs">
      <van-row>
        <van-col span="8">
          <a href="#" class="nav" @click.prevent="showUnavailableMessage">
            <svg-icon name="home-doctor"></svg-icon>
            <p class="title">找醫生</p>
            <p class="desc">按科別問診</p>
          </a>
        </van-col>
        <van-col span="8">
          <router-link
            to="/consult/fast"
            class="nav"
            @click="store.setType(ConsultType.Fast)"
          >
            <svg-icon name="home-graphic"></svg-icon>
            <p class="title">即時問診</p>
            <p class="desc">20s 醫生線上回覆</p>
          </router-link>
        </van-col>
        <van-col span="8">
          <a href="#" class="nav" @click.prevent="showUnavailableMessage">
            <svg-icon name="home-prescribe"></svg-icon>
            <p class="title">開藥門診</p>
            <p class="desc">線上看診更方便</p>
          </a>
        </van-col>
      </van-row>
      <van-row>
        <van-col span="6">
          <router-link class="nav min" to="/order">
            <svg-icon name="home-order"></svg-icon>
            <p class="title">藥品訂單</p>
          </router-link>
        </van-col>
        <van-col span="6">
          <a href="#" class="nav min" @click.prevent="showUnavailableMessage">
            <svg-icon name="home-docs"></svg-icon>
            <p class="title">健康檔案</p>
          </a>
        </van-col>
        <van-col span="6">
          <router-link class="nav min" to="/prescription">
            <svg-icon name="home-rp"></svg-icon>
            <p class="title">我的處方</p>
          </router-link>
        </van-col>
        <van-col span="6">
          <a href="#" class="nav min" @click.prevent="showUnavailableMessage">
            <svg-icon name="home-find"></svg-icon>
            <p class="title">疾病查詢</p>
          </a>
        </van-col>
      </van-row>
    </div>
    <div class="home-banner">
      <van-swipe indicator-color="#fff">
        <van-swipe-item>
          <img src="@/assets/images/ad.png" alt="" />
        </van-swipe-item>
        <van-swipe-item>
          <img src="@/assets/images/ad.png" alt="" />
        </van-swipe-item>
      </van-swipe>
    </div>
    <van-tabs shrink sticky v-model:active="active">
      <van-tab title="關注">
        <knowledge-list type="like" />
      </van-tab>
      <van-tab title="推薦">
        <follow-doctor />
        <knowledge-list type="recommend" />
      </van-tab>
      <van-tab title="減脂">
        <knowledge-list type="fatReduction" />
      </van-tab>
      <van-tab title="飲食">
        <knowledge-list type="food" />
      </van-tab>
    </van-tabs>
  </div>
</template>

<script lang="ts" setup>
import { ConsultType } from '@/enum'
import { useConsultStore } from '@/stores'
import { showUnavailableMessage } from '@/utils/alter'
import { ref } from 'vue'
// 預設顯示的 tab
const active = ref(1)
const store = useConsultStore()
</script>

<style scoped lang="scss">
.home-page {
  padding-bottom: 50px;
}
.home-header {
  height: 100px;
  position: relative;
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 90px;
    background: linear-gradient(180deg, rgba(62, 206, 197, 0.85), #26bcc6);
    border-bottom-left-radius: 150px 20px;
    border-bottom-right-radius: 150px 20px;
  }
  .con {
    position: relative;
    padding: 0 15px;
    > h1 {
      font-size: 18px;
      color: #fff;
      font-weight: normal;
      padding: 20px 0;
      line-height: 1;
      padding-left: 5px;
    }
    .search {
      height: 40px;
      border-radius: 20px;
      box-shadow: 0px 15px 22px -7px rgba(224, 236, 250, 0.8);
      background-color: #fff;
      display: flex;
      align-items: center;
      padding: 0 20px;
      color: var(--cp-dark);
      font-size: 13px;
      .svg-icon {
        font-size: 16px;
        margin-right: 5px;
      }
    }
  }
}
.home-navs {
  padding: 10px 15px 0 15px;
  .nav {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 10px 0;
    .svg-icon {
      font-size: 48px;
    }
    .title {
      font-weight: 500;
      margin-top: 5px;
      color: var(--cp-text1);
    }
    .desc {
      font-size: 11px;
      color: var(--cp-tag);
      margin-top: 2px;
    }
    &.min {
      .svg-icon {
        font-size: 31px;
      }
      .title {
        font-size: 13px;
        color: var(--cp-text2);
        font-weight: normal;
      }
    }
  }
}
.home-banner {
  padding: 10px 15px;
  height: 100px;
  img {
    width: 100%;
    height: 100%;
  }
}
</style>
