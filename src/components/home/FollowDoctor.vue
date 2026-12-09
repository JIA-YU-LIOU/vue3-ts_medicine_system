<template>
  <div class="follow-doctor">
    <div className="head">
      <p>推薦關注</p>
      <a href="javascript:;"> 查看更多<i class="van-icon van-icon-arrow" /></a>
    </div>
    <div class="body">
      <van-swipe
        :width="(150 / 375) * width"
        :showIndicators="false"
        :loop="false"
      >
        <van-swipe-item v-for="item in list" :key="item.id">
          <doctor-card :item="item" />
        </van-swipe-item>
      </van-swipe>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useWindowSize } from '@vueuse/core'
import { getDoctorPage } from '@/services/consult'
import type { DoctorList } from '@/types/consult'
import { onMounted, ref } from 'vue'
// 裝置尺寸寬度
const { width } = useWindowSize()
// 醫生列表
const list = ref<DoctorList>([])
const loadData = async () => {
  const { data } = await getDoctorPage({ current: 1, pageSize: 5 })
  list.value = data.rows
}
onMounted(loadData)
</script>

<style scoped lang="scss">
.follow-doctor {
  background-color: var(--cp-bg);
  height: 250px;
  .head {
    display: flex;
    justify-content: space-between;
    height: 45px;
    align-items: center;
    padding: 0 15px;
    font-size: 13px;
    > a {
      color: var(--cp-tip);
    }
  }
  .body {
    width: 100%;
    overflow: hidden;
  }
}
</style>
