# Google Maps 儲存地點整合指南

## 功能概述

個人美食地圖現在支援連結 Google 帳號並同步 Google Maps 的儲存地點，讓你能夠輕鬆將收藏的美食地點加入到應用中。

## 功能特色

- 🔐 **Google 帳號登入**：使用 Firebase Authentication 安全登入
- 📌 **同步儲存地點**：自動獲取 Google Maps 中的收藏地點
- ➕ **一鍵加入**：輕鬆將儲存地點加入店家列表
- 🔄 **即時同步**：登入後立即同步最新資料

## 設置步驟

### 1. Firebase 項目設置

1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 選擇或創建新項目
3. 啟用 **Authentication**
   - 進入 Authentication > Sign-in method
   - 啟用 **Google** 提供者
4. 啟用 **Firestore Database**
5. 獲取 Firebase 配置：
   - 進入 Project settings > General
   - 複製 `firebaseConfig` 物件

### 2. Google Cloud Console 設置

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 選擇你的項目
3. 啟用以下 API：
   - **Maps JavaScript API**
   - **Places API**
   - **Geocoding API**
4. 設置 OAuth 同意畫面：
   - 進入 APIs & Services > OAuth consent screen
   - 設置應用名稱和範圍
5. 創建 OAuth 2.0 憑證：
   - 進入 APIs & Services > Credentials
   - 創建 OAuth 2.0 Client IDs
   - 添加授權重定向 URI：`http://localhost:3001`（開發環境）

### 3. 應用配置

#### 前端配置 (`frontend/.env`)
```env
REACT_APP_GOOGLE_MAPS_API_KEY=你的Google_Maps_API_Key
```

#### 後端配置 (`backend/.env`)
```env
FIREBASE_KEY_PATH=keys/checheche-30e26-firebase-adminsdk-fbsvc-56e34cf449.json
```

## API 權限說明

### 當前實現
目前應用使用模擬數據來演示功能。要獲取真實的 Google Maps 儲存地點，需要：

### 完整實現需要的權限
1. **Places API Saved Places**：需要 Google 特別批准
2. **OAuth 2.0 範圍**：
   - `https://www.googleapis.com/auth/mapsengine`
   - `https://www.googleapis.com/auth/cloud-platform`

### 替代方案
如果無法獲得完整權限，可以考慮：
- 使用 Google My Maps API（如果用戶分享地圖）
- 讓用戶手動匯入 CSV 格式的儲存地點
- 整合 Google Takeout 導出的資料

## 使用方法

1. **登入 Google 帳號**
   - 點擊「🔐 登入 Google 帳號」按鈕
   - 授權應用訪問你的 Google 帳號

2. **查看儲存地點**
   - 登入後點擊「顯示我的儲存地點」
   - 系統會顯示你的 Google Maps 收藏

3. **加入店家列表**
   - 點擊任何儲存地點的「➕ 加入店家列表」
   - 地點會自動加入到 Firestore 資料庫

## 安全注意事項

- ✅ 使用 Firebase Authentication 確保安全登入
- ✅ API Key 僅用於前端地圖顯示
- ✅ 敏感操作需要用戶明確授權
- ✅ 遵循 Google API 服務條款

## 故障排除

### 登入失敗
- 確認 Firebase 項目配置正確
- 檢查 OAuth 同意畫面設置
- 確認重定向 URI 正確

### 無法獲取儲存地點
- 確認 Google Cloud API 已啟用
- 檢查 API Key 權限
- 查看瀏覽器控制台錯誤訊息

### 地圖不顯示
- 確認 API Key 正確
- 檢查網路連接
- 確認瀏覽器允許地理位置權限

## 未來擴展

- 📍 **即時同步**：當用戶在 Google Maps 中新增收藏時自動同步
- 🗺️ **自訂地圖**：支援 Google My Maps 的整合
- 📊 **數據分析**：分析用戶的美食偏好
- 👥 **社群功能**：分享收藏地點給朋友

## 技術實現

### 前端
- React + TypeScript
- Firebase Authentication
- Google Maps JavaScript API

### 後端
- FastAPI (Python)
- Firebase Admin SDK
- Google Places API (計劃中)

### 資料庫
- Firestore (店家資料)
- Firebase Auth (用戶認證)