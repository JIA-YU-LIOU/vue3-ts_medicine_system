<template>
  <div class="consult-illness-page">
    <nav-bar title="圖文問診" />
    <div class="illness-tip van-hairline--bottom">
      <img class="img" src="@/assets/images/avatar-doctor.svg" />
      <div class="info">
        <p class="tit">線上醫生</p>
        <p class="tip">請描述您的症狀、是否用藥、就醫經歷，或其他資訊</p>
        <p class="safe">
          <svg-icon name="consult-safe" /><span>內容僅醫生可見</span>
        </p>
      </div>
    </div>
    <div class="illness-form">
      <van-field
        type="textarea"
        rows="3"
        placeholder="請詳細描述病情，不得為空"
        v-model="form.illnessDesc"
      ></van-field>
      <div class="item">
        <p>症狀持續時間</p>
        <radio-button :options="timeOptions" v-model="form.illnessTime" />
      </div>
      <div class="item">
        <p>此次生病是否有就診過？</p>
        <radio-button :options="flagOptions" v-model="form.consultFlag" />
      </div>
      <div class="illness-img">
        <van-uploader
          @delete="onDeleteImg"
          :after-read="onAfterRead"
          upload-icon="photo-o"
          upload-text="上傳圖片"
          max-count="9"
          v-model="fileList"
        />
        <p class="tip" v-if="!fileList.length">
          上傳內容僅醫生可見，最多 9 張圖，最大 5MB
        </p>
      </div>
      <van-button type="primary" block round :class="{ disabled }" @click="next"
        >下一步
      </van-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { flagOptions, timeOptions } from '@/constant/constant'
import { uploadImage } from '@/services/consult'
import { useConsultStore } from '@/stores'
import type { ConsultIllness, Image } from '@/types/consult'
import {
  showConfirmDialog,
  showToast,
  type UploaderAfterRead,
  type UploaderFileListItem
} from 'vant'
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

// 表單資料
const form = ref<ConsultIllness>({
  illnessDesc: '',
  illnessTime: undefined,
  consultFlag: undefined,
  pictures: []
})
// 上傳列表
const fileList = ref<Image[]>([])

// 上傳
const onAfterRead: UploaderAfterRead = (item) => {
  if (Array.isArray(item)) return
  if (!item.file) return
  item.status = 'uploading'
  item.message = '上傳中...'
  uploadImage(item.file)
    .then((res) => {
      item.status = 'done'
      item.message = undefined
      item.url = res.data.url
      form.value.pictures?.push(res.data)
    })
    .catch(() => {
      item.status = 'failed'
      item.message = '上傳失敗'
    })
}

// 刪除上傳
const onDeleteImg = (item: UploaderFileListItem) => {
  form.value.pictures = form.value.pictures?.filter(
    (pic) => pic.url !== item.url
  )
}

// 按鈕停用 / 啟用
const disabled = computed(
  () =>
    !form.value.illnessDesc ||
    form.value.illnessTime === undefined ||
    form.value.consultFlag === undefined
)

// 前往下一步
const router = useRouter()
const store = useConsultStore()
const next = () => {
  if (!form.value.illnessDesc) return showToast('病情描述不得為空！')
  if (form.value.illnessTime === undefined)
    return showToast('請選擇症狀持續時間！')
  if (form.value.consultFlag === undefined) return showToast('請選擇就診情形！')
  store.setIllness(form.value)
  router.push('/user/patient?isChange=1')
}

// 返回時顯示病情
onMounted(() => {
  if (store.consult.illnessDesc) {
    showConfirmDialog({
      title: '沿用舊資料',
      message: '是否恢復您之前填寫的病情資料呢？',
      confirmButtonText: '確認',
      cancelButtonText: '取消',
      closeOnPopstate: false
    }).then(() => {
      const { illnessDesc, illnessTime, consultFlag, pictures } = store.consult
      form.value = { illnessDesc, illnessTime, consultFlag, pictures }
      fileList.value = pictures || []
    })
  }
})
</script>

<style scoped lang="scss">
.consult-illness-page {
  padding-top: 46px;
  .illness-tip {
    display: flex;
    padding: 15px;
    .img {
      width: 52px;
      height: 52px;
      border-radius: 4px;
      overflow: hidden;
      margin-top: 10px;
    }
    .info {
      flex: 1;
      padding-left: 12px;
      .tit {
        font-size: 16px;
        margin-bottom: 5px;
      }
      .tip {
        padding: 12px;
        background: var(--cp-bg);
        color: var(--cp-text3);
        font-size: 13px;
        margin-bottom: 10px;
      }
      .safe {
        font-size: 10px;
        color: var(--cp-text3);
        display: flex;
        align-items: center;
        .svg-icon {
          font-size: 12px;
          margin-right: 2px;
        }
      }
    }
  }
  .illness-form {
    padding: 15px;
    .van-field {
      padding: 0;
      &::after {
        border-bottom: none;
      }
    }
    .item {
      > p {
        color: var(--cp-text3);
        padding: 15px 0;
      }
    }
  }
  .illness-img {
    padding-top: 16px;
    margin-bottom: 40px;
    display: flex;
    align-items: center;
    .tip {
      font-size: 12px;
      color: var(--cp-tip);
    }
    ::v-deep() {
      .van-uploader {
        &__preview {
          &-delete {
            left: -6px;
            top: -6px;
            border-radius: 50%;
            background-color: var(--cp-primary);
            width: 20px;
            height: 20px;
            &-icon {
              transform: scale(0.9) translate(-22%, 22%);
            }
          }
          &-image {
            border-radius: 8px;
            overflow: hidden;
          }
        }
        &__upload {
          border-radius: 8px;
        }
        &__upload-icon {
          color: var(--cp-text3);
        }
      }
    }
  }
  .van-button {
    font-size: 16px;
    margin-bottom: 20px;
    &.disabled {
      opacity: 1;
      background: #fafafa;
      color: #d9dbde;
      border: #fafafa;
    }
  }
}
</style>
