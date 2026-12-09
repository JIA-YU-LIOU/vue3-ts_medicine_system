<template>
  <div class="patient-page">
    <nav-bar :title="isChange ? '選擇患者' : '家庭檔案'" />
    <div class="patient-change" v-if="isChange">
      <h3>請選擇患者資訊</h3>
      <p>方便醫生診斷，資訊僅醫生可讀取</p>
    </div>
    <div class="patient-list">
      <div
        class="patient-item"
        v-for="item in list"
        :key="item.id"
        @click="selectedPatient(item)"
        :class="{ selected: patientId === item.id }"
      >
        <div class="info">
          <span class="name">{{ item.name }}</span>
          <span class="id">{{
            item.idCard.replace(/^(.{6}).+(.{4})$/, '$1********$2')
          }}</span>
          <span>{{ item.genderValue }}</span>
          <span>{{ item.age }} 歲</span>
        </div>
        <div class="icon">
          <svg-icon name="user-edit" @click.stop="showPopup(item)" />
        </div>
        <div class="tag" v-if="item.defaultFlag === 1">默認</div>
      </div>
      <div class="patient-add" v-if="list.length < 6" @click="showPopup()">
        <svg-icon name="user-add" />
        <p>新增患者</p>
      </div>
      <div class="patient-tip">最多可新增6位患者</div>
    </div>
    <div class="patient-next" v-if="isChange">
      <van-button type="primary" round block @click="next">下一步</van-button>
    </div>
    <van-popup position="right" v-model:show="show">
      <nav-bar
        :back="() => (show = false)"
        :title="patient.id ? '編輯患者' : '新增患者'"
        right-text="儲存"
        @click-right="onSubmit"
      />
      <van-form autocomplete="off" ref="form" style="margin-top: 50px">
        <van-field
          label="真實姓名"
          placeholder="請輸入真實姓名"
          v-model="patient.name"
          :rules="nameRules"
        />
        <van-field
          label="身分證"
          placeholder="請輸入身分證"
          v-model="patient.idCard"
          :rules="idCardRules"
        />
        <van-field label="性別">
          <template #input>
            <radio-button :options="genderOptions" v-model="patient.gender" />
          </template>
        </van-field>
        <van-field label="默認就診人">
          <template #input>
            <van-checkbox round v-model="defaultFlag" />
          </template>
        </van-field>
      </van-form>
      <van-action-bar v-if="patient.id">
        <van-action-bar-button @click="remove">删除</van-action-bar-button>
      </van-action-bar>
    </van-popup>
  </div>
</template>

<script lang="ts" setup>
import SvgIcon from '@/components/SvgIcon.vue'
import { genderOptions } from '@/constant/constant'
import router from '@/router'
import {
  addPatient,
  delPatient,
  editPatient,
  getPatientList
} from '@/services/user'
import { useConsultStore } from '@/stores'
import type { Patient, PatientList } from '@/types/user'
import { idCardRules, nameRules } from '@/utils/rules'
import { showConfirmDialog, showToast, type FormInstance } from 'vant'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

// 病患列表
const list = ref<PatientList>([])
// 取得病患列表
const loadList = async () => {
  let res = await getPatientList()
  // 如果沒有病患，新增預設病患
  if (!res.data.length) {
    await addPatient({
      name: '小美',
      idCard: '11010119890512132X',
      gender: 0,
      defaultFlag: 1
    })
    res = await getPatientList()
  }
  list.value = res.data
  // 預設選中的患者
  if (isChange.value && list.value.length) {
    const defaultPatient = list.value.find((item) => item.defaultFlag === 1)
    if (defaultPatient) {
      patientId.value = defaultPatient?.id
    } else {
      patientId.value = list.value[0]?.id
    }
  }
}
onMounted(() => loadList())

// 新增表單顯示
const show = ref(false)
const showPopup = (item?: Patient) => {
  if (item) {
    const { id, name, idCard, gender, defaultFlag } = item
    patient.value = { id, name, idCard, gender, defaultFlag }
  } else {
    form.value?.resetValidation()
    patient.value = { ...initPatient }
  }
  show.value = true
}

// 預設表單資料
const initPatient: Patient = {
  name: '',
  idCard: '',
  gender: 0,
  defaultFlag: 0
}

// 新增病患表單資料
const patient = ref<Patient>({ ...initPatient })

// van-checkbox 值為 boolean 轉換為 number
const defaultFlag = computed({
  get: () => (patient.value.defaultFlag === 1 ? true : false),
  set: (value) => (patient.value.defaultFlag = value ? 1 : 0)
})

// 儲存病患資料
const form = ref<FormInstance>()
const onSubmit = async () => {
  // 表單驗證
  await form.value?.validate()
  // 依身分證驗證驗證性別
  const gender = +patient.value.idCard.slice(-2, -1) % 2
  if (gender !== patient.value.gender) {
    await showConfirmDialog({
      title: '錯誤提示',
      message: '選擇的性別和身分證的資料不一致\n您確定要送出嗎？'
    })
  }
  if (patient.value.id) {
    await editPatient(patient.value)
  } else {
    await addPatient(patient.value)
  }
  show.value = false
  loadList()
  showToast(patient.value.id ? '編輯成功！' : '新增成功！')
}

// 刪除病患資料
const remove = async () => {
  if (patient.value.id) {
    await showConfirmDialog({
      title: '刪除確認',
      message: `您確認要刪除 ${patient.value.name} 嗎？`
    })
    await delPatient(patient.value.id)
    show.value = false
    loadList()
    showToast('刪除成功！')
  }
}

// 是否為選擇患者
const route = useRoute()
const isChange = computed(() => route.query.isChange === '1')

// 選中的患者
const patientId = ref<string>()
// 選擇患者
const selectedPatient = (item: Patient) => {
  if (isChange.value) {
    patientId.value = item.id
  }
}

// 下一步
const store = useConsultStore()
const next = () => {
  if (!patientId.value) return showToast('請選擇患者')
  store.setPatient(patientId.value)
  router.push('/consult/pay')
}
</script>

<style scoped lang="scss">
.patient-page {
  padding: 46px 0 80px;
  ::v-deep() {
    .van-popup {
      width: 100%;
      height: 100%;
    }
    .van-action-bar {
      padding: 0 10px;
      margin-bottom: 10px;
      .van-button {
        color: var(--cp-price);
        background-color: var(--cp-bg);
      }
    }
  }
}
.patient-list {
  padding: 15px;
}
.patient-item {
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
        width: 80px;
        margin-right: 0;
      }
      &.id {
        color: var(--cp-text2);
        width: 180px;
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
  &.selected {
    border-color: var(--cp-primary);
    background-color: var(--cp-plain);
    .icon {
      color: var(--cp-primary);
    }
  }
}
.patient-add {
  background-color: var(--cp-bg);
  color: var(--cp-primary);
  text-align: center;
  padding: 15px 0;
  border-radius: 8px;
  .cp-icon {
    font-size: 24px;
  }
}
.patient-tip {
  color: var(--cp-tag);
  padding: 12px 0;
}
.patient-change {
  padding: 15px;
  > h3 {
    font-weight: normal;
    margin-bottom: 5px;
  }
  > p {
    color: var(--cp-text3);
  }
}
.patient-next {
  padding: 15px;
  background-color: #fff;
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 80px;
  box-sizing: border-box;
}
</style>
