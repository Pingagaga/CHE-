# 個人美食地圖應用 🍜

一個功能完整的個人美食地圖應用，讓你能夠探索附近美食、收藏喜歡的地點，並與 Google Maps 同步。

## ✨ 功能特色

- 🗺️ **互動式地圖**：使用 Google Maps 顯示附近美食地點
- 🔍 **智慧篩選**：按食物類型、評分篩選店家
- ⭐ **評分系統**：查看和篩選高評分美食
- 🧭 **導航整合**：一鍵開啟 Google Maps 導航
- 🔐 **Google 帳號同步**：連結 Google Maps 儲存地點
- 💾 **雲端儲存**：使用 Firestore 儲存個人收藏
- 📱 **響應式設計**：支援桌面和手機端

## 🚀 快速開始

### 環境需求

- Node.js 16+
- Python 3.8+
- Google Cloud 帳號
- Firebase 項目

### 安裝步驟

1. **複製專案**
   ```bash
   git clone <repository-url>
   cd che-che
   ```

2. **設置後端**
   ```bash
   cd backend
   pip install -r requirements.txt
   cp .env.example .env
   # 編輯 .env 文件，添加你的 Firebase 憑證
   ```

3. **設置前端**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   # 編輯 .env 文件，添加 Google Maps API Key
   ```

4. **啟動應用**
   ```bash
   # 後端 (新終端)
   cd backend
   python main.py

   # 前端 (新終端)
   cd frontend
   npm start
   ```

5. **訪問應用**
   - 前端：http://localhost:3000
   - 後端 API：http://localhost:8000

## 📋 API 設定

### Google Maps API
1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 啟用以下 API：
   - Maps JavaScript API
   - Places API
   - Geocoding API
3. 創建 API Key 並添加到 `frontend/.env`

### Firebase 設定
1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 創建新項目並啟用：
   - Authentication (Google 提供者)
   - Firestore Database
3. 下載服務帳號金鑰到 `backend/keys/`
4. 更新 `backend/.env` 中的金鑰路徑

## 🏗️ 專案結構

```
che-che/
├── frontend/                 # React 前端應用
│   ├── src/
│   │   ├── App.tsx         # 主應用元件
│   │   ├── App.css         # 樣式文件
│   │   └── index.tsx       # 應用入口
│   ├── package.json
│   └── .env                # 環境變數
├── backend/                 # FastAPI 後端
│   ├── main.py            # 主應用文件
│   ├── requirements.txt   # Python 依賴
│   └── .env               # 環境變數
├── docs/                   # 文檔
└── README.md
```

## 🔧 開發指南

### 前端開發
```bash
cd frontend
npm install          # 安裝依賴
npm start           # 啟動開發伺服器
npm run build       # 建置生產版本
npm test            # 運行測試
```

### 後端開發
```bash
cd backend
pip install -r requirements.txt  # 安裝依賴
python main.py                  # 啟動伺服器
```

### 代碼風格
- 前端：TypeScript + ESLint
- 後端：Python + Black
- 提交前請運行代碼格式化

## 📚 API 文檔

### 店家管理
- `GET /shops` - 獲取所有店家
- `POST /shops` - 新增店家
- `PUT /shops/{id}` - 更新店家
- `DELETE /shops/{id}` - 刪除店家

### 儲存地點同步
- `GET /saved-places` - 獲取用戶儲存地點（模擬）

## 🔐 安全注意事項

- 不要將 API 金鑰提交到版本控制
- 使用環境變數管理敏感配置
- 定期輪換服務帳號金鑰
- 啟用 Firebase 安全規則

## 🐛 故障排除

### 常見問題

**地圖不顯示**
- 檢查 Google Maps API Key 是否正確
- 確認 API 已啟用且有足夠配額

**登入失敗**
- 驗證 Firebase 配置
- 檢查 OAuth 同意畫面設定

**後端連接錯誤**
- 確認後端服務正在運行
- 檢查 CORS 設定

### 獲取幫助
1. 檢查瀏覽器控制台錯誤
2. 查看後端日誌
3. 參考 [Google Maps API 文檔](https://developers.google.com/maps)
4. 查看 [Firebase 文檔](https://firebase.google.com/docs)

## 📄 授權

本專案採用 MIT 授權條款。

## 🤝 貢獻指南

歡迎提交 Issue 和 Pull Request！

1. Fork 此專案
2. 創建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📞 聯絡資訊

如有問題或建議，請透過以下方式聯絡：
- 開啟 [GitHub Issue](https://github.com/your-repo/issues)
- 發送郵件至：your-email@example.com

---

**享受探索美食的樂趣！🍽️**