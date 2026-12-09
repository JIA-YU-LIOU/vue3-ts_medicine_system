// 問診類型
export enum ConsultType {
  /** 找醫生 */
  Doctor = 1,
  /** 即時問診 */
  Fast,
  /** 開藥問診 */
  Medication
}

// 發病時間
export enum IllnessTime {
  Week = 1,
  Month,
  HalfYear,
  More
}

// 問診室消息類型
export enum MsgType {
  /** 文字聊天 */
  MsgText = 1,
  /** 消息聊天 */
  MsgImage = 4,
  /** 患者訊息 */
  CardPat = 21,
  /** 處方訊息 */
  CardPre = 22,
  /** 未評價訊息 */
  CardEvaForm = 23,
  /** 已評價訊息 */
  CardEva = 24,
  /** 通用通知 */
  Notify = 31,
  /** 溫馨提示 */
  NotifyTip = 32,
  /** 取消提示 */
  NotifyCancel = 33
}

// 處方狀態
export enum PrescriptionStatus {
  /** 未付款 */
  NotPayment = 1,
  /** 已付款 */
  Payment = 2,
  /** 已失效 */
  Invalid = 3
}

// 問診訂單
export enum OrderType {
  /** 待支付 */
  ConsultPay = 1,
  /** 待接診 */
  ConsultWait = 2,
  /** 問診中 */
  ConsultChat = 3,
  /** 問診完成 */
  ConsultComplete = 4,
  /** 取消問診 */
  ConsultCancel = 5,

  // 藥品訂單
  /** 待支付 */
  MedicinePay = 10,
  /** 待發貨 */
  MedicineSend = 11,
  /** 待收貨 */
  MedicineTake = 12,
  /** 已完成 */
  MedicineComplete = 13,
  /** 取消訂單 */
  MedicineCancel = 14
}

// 物流狀態
export enum ExpressStatus {
  /** 已出貨 */
  Delivered = 1,
  /** 已收穫 */
  Received = 2,
  /** 運輸中 */
  Transit = 3,
  /** 派送終 */
  Delivery = 4,
  /** 已簽收 */
  Signed = 5
}
