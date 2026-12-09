<template>
  <div class="login-page">
    <nav-bar title="登入" right-text="註冊" />
    <div class="login-head">
      <h3>{{ isPass ? '密碼登入' : '簡訊登入' }}</h3>
      <a href="javascript:;">
        <span @click="isPass = !isPass">{{
          isPass ? '簡訊登入' : '密碼登入'
        }}</span>
        <van-icon name="arrow"></van-icon>
      </a>
    </div>
    <van-form autocomplete="off" @submit="onSubmit" ref="form">
      <div class="default-account">
        <p>預設手機號碼：13211112222</p>
        <p v-if="isPass">預設密碼：abc12345</p>
      </div>
      <van-field
        v-model="mobile"
        placeholder="請輸入手機號碼"
        type="tel"
        name="mobile"
        :rules="mobileRules"
      ></van-field>
      <van-field
        v-if="isPass"
        placeholder="請輸入密碼"
        name="密碼"
        :type="isShow ? 'text' : 'password'"
        v-model="password"
        :rules="passwordRules"
        autocomplete="off"
      >
        <template #button>
          <svg-icon
            @click="isShow = !isShow"
            :name="isShow ? 'login-eye-off' : 'login-eye-on'"
          />
        </template>
      </van-field>
      <van-field
        v-else
        placeholder="簡訊驗證碼"
        :rules="codeRules"
        v-model="code"
      >
        <template #button>
          <span
            class="btn-send"
            :class="{ active: time > 0 }"
            @click="onSend"
            >{{ time > 0 ? `${time}秒後再次發送` : '發送驗證碼' }}</span
          >
        </template>
      </van-field>
      <div class="cp-cell" v-if="!isPass && resCode !== ''">
        簡訊驗證碼：{{ resCode }}
      </div>
      <div class="cp-cell">
        <van-checkbox v-model="agree">
          <span>我已同意</span>
          <a href="javascript:;">使用者協議</a>
          <span>及</span>
          <a href="javascript:;">隱私條款</a>
        </van-checkbox>
      </div>
      <div class="cp-cell">
        <van-button block round type="primary" native-type="submit"
          >登入
        </van-button>
      </div>
      <div class="cp-cell">
        <a href="javascript:;">忘記密碼？</a>
      </div>
    </van-form>
  </div>
</template>

<script lang="ts" setup>
import SvgIcon from '@/components/SvgIcon.vue'
import { loginByMobile, loginByPassword, sendMobileCode } from '@/services/user'
import { useUserStore } from '@/stores'
import { codeRules, mobileRules, passwordRules } from '@/utils/rules'
import { showSuccessToast, showToast, type FormInstance } from 'vant'
import { onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const mobile = ref('13211112222')
const password = ref('abc12345')
const agree = ref(false)

const userStore = useUserStore()
const router = useRouter()
const route = useRoute()

// 登入
const onSubmit = async () => {
  // 是否有勾選使用者協議
  if (!agree.value) return showToast('請勾選使用者協議')
  const res = isPass.value
    ? await loginByPassword(mobile.value, password.value)
    : await loginByMobile(mobile.value, code.value)
  userStore.setUser(res.data)
  showSuccessToast('登入成功!')
  router.replace((route.query.returnUrl as string) || '/user')
}

// 登入方式切換
const isPass = ref(true)
const code = ref('')
const resCode = ref('')
const time = ref(0)
const form = ref<FormInstance>()
let timer: number

// 發送驗證碼
const onSend = async () => {
  if (time.value > 0) return
  await form.value?.validate('mobile')
  const res = await sendMobileCode(mobile.value, 'login')
  showSuccessToast('發送成功')
  resCode.value = res.data.code
  time.value = 60
  // 開啟倒數
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    time.value--
    if (time.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
}
// 移除計時器
onUnmounted(() => clearInterval(timer))

const isShow = ref(false)
</script>

<style scoped lang="scss">
.login {
  &-page {
    padding-top: 46px;
  }

  &-head {
    padding: 30px 30px 50px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    line-height: 1;

    h3 {
      font-weight: normal;
      font-size: 24px;
    }

    a {
      font-size: 15px;
    }
  }

  &-other {
    margin-top: 60px;
    padding: 0 30px;

    .icon {
      display: flex;
      justify-content: center;

      img {
        width: 36px;
        height: 36px;
        padding: 4px;
      }
    }
  }
}

.van-form {
  padding: 0 14px;
  .default-account {
    padding: 0 3.73333vw;

    p {
      font-size: 3.5vw;
      line-height: 1.6;
      color: #de0000;
    }
  }

  .cp-cell {
    height: 52px;
    line-height: 24px;
    padding: 14px 16px;
    box-sizing: border-box;
    display: flex;
    align-items: center;

    .van-checkbox {
      a {
        color: var(--cp-primary);
        padding: 0 5px;
      }
    }
  }
  .btn-send {
    color: var(--cp-primary);
    &:active {
      color: rgba(22, 194, 163, 0.5);
    }
  }
}
</style>
