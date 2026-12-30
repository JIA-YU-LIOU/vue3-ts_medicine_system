# 診療系統｜Vue 3 + TypeScript

以 Vue 3、TypeScript 與 Vite 製作的行動版診療系統前端，涵蓋線上問診、家庭檔案、處方與藥品訂單流程。

## 功能介紹

- 手機號碼登入與個人中心
- 即時問診、選擇科室與病情描述
- 問診室與問診紀錄查詢
- 家庭檔案與地址管理
- 處方查詢、藥品訂單與物流資訊
- 付款流程與結果頁面
- 健康百科與消息通知

## 技術架構

| 技術 | 用途 |
| --- | --- |
| Vue 3、TypeScript | 頁面與型別管理 |
| Vite | 開發與建置 |
| Vue Router、Pinia | 路由與狀態管理 |
| Vant、Sass | 行動版介面與樣式 |
| Axios | API 請求 |
| Socket.IO Client | 即時通訊 |
| Mock.js、Vitest | 模擬資料與測試 |

## 本機啟動

需求為 Node.js `^22.18.0 || >=24.12.0` 與 npm。

```bash
git clone https://github.com/JIA-YU-LIOU/vue3-ts_medicine_system.git
cd vue3-ts_medicine_system
npm install
npm run dev
```

依終端機顯示的網址開啟網站。Vite 已設定使用 `src/mock` 的模擬資料，部分功能可能需要對應的後端服務。

## 測試登入與支付

登入時請使用專案維護者提供的測試手機號碼與密碼。支付寶測試請使用沙箱帳號及沙箱支付密碼。

## 常用指令

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run build` | 型別檢查並建置 |
| `npm run preview` | 預覽建置結果 |
| `npm run type-check` | 執行型別檢查 |
| `npm run test` | 執行 Vitest |
| `npm run lint` | 檢查並自動修正程式碼 |
| `npm run format` | 格式化原始碼 |

## 專案結構

```text
src/
├── icons/     # SVG 圖示
├── mock/      # 模擬 API
├── router/    # 路由與登入守衛
├── stores/    # Pinia 狀態
├── types/     # TypeScript 型別
└── views/     # 各功能頁面
```

本專案供作品展示與開發學習使用。
