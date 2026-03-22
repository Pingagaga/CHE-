# 貢獻指南

歡迎為個人美食地圖應用做出貢獻！請遵循以下指南確保代碼品質和一致性。

## 🚀 快速開始

1. Fork 此專案
2. 創建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📝 開發規範

### 代碼風格

#### 前端 (React/TypeScript)
- 使用 TypeScript 進行類型檢查
- 遵循 ESLint 配置
- 使用 Prettier 格式化代碼
- 組件命名使用 PascalCase
- 變數和函數使用 camelCase

#### 後端 (Python/FastAPI)
- 使用 Black 格式化代碼
- 遵循 PEP 8 規範
- 使用類型提示
- 函數和變數使用 snake_case

### 提交訊息格式
```
type(scope): description

[optional body]

[optional footer]
```

類型：
- `feat`: 新功能
- `fix`: 修復錯誤
- `docs`: 文檔更新
- `style`: 代碼格式調整
- `refactor`: 代碼重構
- `test`: 測試相關
- `chore`: 建置工具或輔助工具變更

範例：
```
feat(auth): add Google OAuth integration

- Implement Firebase authentication
- Add login/logout UI components
- Update user state management

Closes #123
```

## 🧪 測試

### 前端測試
```bash
cd frontend
npm test
```

### 後端測試
```bash
cd backend
python -m pytest
```

## 📋 Pull Request 檢查清單

提交 PR 前請確保：

- [ ] 代碼通過所有測試
- [ ] 代碼通過 ESLint/Black 檢查
- [ ] 更新相關文檔
- [ ] 添加適當的類型定義
- [ ] 測試功能在不同瀏覽器上正常工作
- [ ] 遵循安全最佳實踐

## 🐛 報告錯誤

使用 GitHub Issues 報告錯誤時，請提供：

1. **錯誤描述**：清楚說明問題
2. **重現步驟**：如何重現錯誤
3. **預期行為**：應該發生什麼
4. **實際行為**：實際發生什麼
5. **環境資訊**：
   - 瀏覽器版本
   - 作業系統
   - Node.js/Python 版本

## 💡 功能請求

功能請求請使用 GitHub Issues，並標記為 `enhancement`。請描述：

1. **功能描述**：想要什麼功能
2. **使用場景**：何時何地使用
3. **價值**：為什麼需要這個功能

## 📚 文檔

- 更新 README.md 以反映新功能
- 在 `docs/` 目錄添加詳細文檔
- 為 API 端點添加 Swagger 文檔

## 🔒 安全

- 不要提交 API 金鑰或敏感資訊
- 使用環境變數管理配置
- 遵循 OWASP 安全指南
- 定期更新依賴套件

## 🎯 行為準則

- 尊重所有貢獻者
- 保持專業和建設性
- 歡迎新手貢獻者
- 鼓勵知識分享

## 📞 聯絡

如有問題，請：
1. 查看現有 Issues
2. 開啟新 Issue
3. 加入我們的 Discord 社群（如果有的話）

感謝你的貢獻！🎉