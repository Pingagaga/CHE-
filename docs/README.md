# 個人美食地圖系統說明

## 概述
個人美食地圖是一個全棧應用，讓用戶記錄和發現附近的寶藏美食店家。應用使用地理位置來顯示用戶附近的已記錄店家。

## 技術棧
- **前端**: React TSX (不使用 Tailwind CSS)
- **後端**: Python FastAPI
- **資料庫**: Google Firestore
- **地圖服務**: Google Maps API

## 功能
- 獲取用戶當前地理位置
- 顯示附近已記錄的美食店家
- 添加新店家到資料庫
- 地圖視覺化

## 安裝與設置

### 前端
1. 進入 `frontend` 文件夹
2. 安裝依賴: `npm install`
3. 設置 Google Maps API Key: 創建 `.env` 文件並添加 `REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key`
4. 啟動開發服務器: `npm start`

### 後端
1. 進入 `backend` 文件夹
2. 安裝依賴: `pip install -r requirements.txt`
3. 設置 Firebase: 下載 service account key 並放置在 `backend/` 文件夹，更新 `main.py` 中的路徑
4. 啟動服務器: `python main.py`

### 資料庫
- 使用 Google Firestore，需要 Google Cloud 項目和 Firebase 項目
- 集合名稱: `shops`
- 文檔結構:
  ```json
  {
    "name": "店家名稱",
    "lat": 緯度,
    "lng": 經度,
    "description": "描述"
  }
  ```

## API 端點
- `GET /nearby-shops?lat={lat}&lng={lng}&radius={radius}`: 獲取附近店家
- `POST /add-shop`: 添加新店家

## 啟動腳本
- Windows: `start.bat`
- Unix/Linux/Mac: `start.sh`

這些腳本會同時啟動前端和後端服務。

## 注意事項
- 確保啟用地理位置權限
- Google Maps API 需要有效的 API Key
- Firestore 需要正確的 Firebase 配置