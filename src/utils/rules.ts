import type { FieldRule } from 'vant'

// 表單驗證規則
const mobileRules: FieldRule[] = [
  { required: true, message: '請輸入手機號碼' },
  { pattern: /^1[3-9]\d{9}$/, message: '手機號碼格式錯誤' }
]

const passwordRules: FieldRule[] = [
  { required: true, message: '請輸入密碼' },
  { pattern: /^\w{8,24}$/, message: '密碼需8-24個字元' }
]

const codeRules: FieldRule[] = [
  { required: true, message: '請輸入驗證碼' },
  { pattern: /^\d{6}$/, message: '驗證碼需為6個字元' }
]

const nameRules: FieldRule[] = [
  { required: true, message: '請輸入真實姓名' },
  {
    pattern: /^(?:[\u4e00-\u9fa5.]{2,16})$/,
    message: '真實姓名需為中文2-16個字元'
  }
]

const idCardRules: FieldRule[] = [
  { required: true, message: '請輸入身分證' },
  {
    pattern:
      /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/,
    message: '身分證格式錯誤'
    // 11010119890512132X 110101198203195893 110101198307212600 110101198702171378
  }
]

export { mobileRules, passwordRules, codeRules, nameRules, idCardRules }
