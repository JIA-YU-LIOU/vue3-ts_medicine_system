<template>
  <div class="article">
    <nav-bar title="健康百科" />
    <div class="article-list">
      <van-list :finished="true" finished-text="沒有更多了"> </van-list>
    </div>
  </div>
</template>

<script lang="ts" setup></script>

<style scoped lang="scss">
.article {
  padding-top: 46px;
  padding-bottom: 50px;
  background-color: var(--cp-bg);
  min-height: calc(100vh - 46px);
  .article-list {
    padding: 10px 15px;
  }
}
</style>
