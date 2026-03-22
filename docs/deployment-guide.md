# 部署指南

本指南說明如何將個人美食地圖應用部署到生產環境。

## 前置需求

- Google Cloud 帳號
- Firebase 項目
- 網域名稱（可選）
- Docker（可選）

## 部署選項

### 選項 1: Vercel + Google Cloud Run（推薦）

#### 前端部署到 Vercel

1. **連接 GitHub**
   ```bash
   # 推送代碼到 GitHub
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **在 Vercel 部署**
   - 前往 [Vercel](https://vercel.com)
   - 連接 GitHub 倉庫
   - 設置環境變數：
     ```
     REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key
     ```

3. **建置設定**
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

#### 後端部署到 Google Cloud Run

1. **建置 Docker 映像**
   ```bash
   cd backend
   docker build -t che-che-backend .
   ```

2. **推送映像到 Google Container Registry**
   ```bash
   gcloud builds submit --tag gcr.io/YOUR_PROJECT/che-che-backend
   ```

3. **部署到 Cloud Run**
   ```bash
   gcloud run deploy che-che-backend \
     --image gcr.io/YOUR_PROJECT/che-che-backend \
     --platform managed \
     --allow-unauthenticated \
     --set-env-vars FIREBASE_KEY_PATH=/app/keys/service-account.json \
     --set-secrets FIREBASE_KEY=/app/keys/service-account.json:latest
   ```

### 選項 2: Heroku 部署

#### 前端部署
```bash
cd frontend
npm install -g serve
serve -s build -l 3000
```

#### 後端部署
```bash
cd backend
heroku create che-che-backend
git push heroku main
```

### 選項 3: Docker Compose

使用提供的 `docker-compose.yml` 文件：

```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - REACT_APP_GOOGLE_MAPS_API_KEY=${REACT_APP_GOOGLE_MAPS_API_KEY}

  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - FIREBASE_KEY_PATH=${FIREBASE_KEY_PATH}
    volumes:
      - ./backend/keys:/app/keys
```

## 生產環境配置

### 環境變數
```bash
# 前端
REACT_APP_GOOGLE_MAPS_API_KEY=your_production_api_key

# 後端
FIREBASE_KEY_PATH=keys/production-service-account.json
CORS_ORIGINS=https://yourdomain.com
```

### Firebase 安全規則
```javascript
// Firestore 規則
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /shops/{shopId} {
      allow read, write: if request.auth != null;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Google Maps API 限制
- 設定生產 API Key 的 HTTP 參考來源限制
- 設定每日配額限制
- 啟用計費以獲得更高配額

## 網域設定

### 自訂網域
1. 在 Vercel/Cloud Run 設定中添加自訂網域
2. 更新 Google Cloud Console 的授權重定向 URI
3. 更新 CORS 設定

### HTTPS
- Vercel 和 Cloud Run 自動提供 HTTPS
- 確保所有 API 調用使用 HTTPS

## 監控和維護

### 日誌
- Cloud Run: 使用 Cloud Logging
- Vercel: 使用 Vercel Analytics

### 效能監控
- Google Cloud Monitoring
- Firebase Performance Monitoring

### 備份
- Firestore 自動備份
- 定期匯出重要資料

## 故障排除

### 常見問題

**CORS 錯誤**
- 檢查 CORS_ORIGINS 環境變數
- 確保後端允許前端網域

**Firebase 認證錯誤**
- 驗證服務帳號金鑰
- 檢查 Firebase 項目配置

**API 配額超限**
- 監控 Google Cloud Console 的用量
- 考慮升級付費方案

## 成本估算

### 每月成本（估計）
- Google Maps API: $5-50（視使用量）
- Firebase: $0-25（視使用量）
- Cloud Run: $0-10（視使用量）
- Vercel: $0（免費方案）

總計：**$5-85/月**

## 更新部署

### 自動部署
- 設定 GitHub Actions 自動部署
- 推送 main 分支時自動更新

### 手動更新
```bash
# 前端
vercel --prod

# 後端
gcloud builds submit --tag gcr.io/YOUR_PROJECT/che-che-backend:v2
gcloud run deploy che-che-backend --image gcr.io/YOUR_PROJECT/che-che-backend:v2
```

## 安全檢查清單

- [ ] API 金鑰已設定 HTTP 參考來源限制
- [ ] Firebase 安全規則已配置
- [ ] 環境變數不包含敏感資訊
- [ ] HTTPS 已啟用
- [ ] CORS 設定正確
- [ ] 服務帳號權限最小化