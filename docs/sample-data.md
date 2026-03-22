# Firestore 店家資料示例

以下是應該在 Firestore `shops` 集合中的文檔結構：

## 文檔格式

```json
{
  "name": "店家名稱",
  "lat": 25.0330,
  "lng": 121.5654,
  "description": "簡短描述",
  "type": "日式",
  "rating": 4.5,
  "hours": "11:00-22:00"
}
```

## 欄位說明

- **name** (string): 店家名稱 [必填]
- **lat** (number): 緯度 [必填]
- **lng** (number): 經度 [必填]
- **description** (string): 店家描述
- **type** (string): 食物類型，支援的值：
  - 日式
  - 港式
  - 中式
  - 義大利式
  - 美式
  - 韓式
- **rating** (number): 評分，範圍 0-5
- **hours** (string): 營業時間，例如 "11:00-22:00"

## 示例數據

### 示例 1：日式拉麵店
```json
{
  "name": "東京拉麵館",
  "lat": 25.0330,
  "lng": 121.5654,
  "description": "道地日式豚骨拉麵",
  "type": "日式",
  "rating": 4.7,
  "hours": "11:00-22:00"
}
```

### 示例 2：港式飲茶店
```json
{
  "name": "香港茶樓",
  "lat": 25.0400,
  "lng": 121.5700,
  "description": "正宗港式點心",
  "type": "港式",
  "rating": 4.5,
  "hours": "10:00-23:00"
}
```

### 示例 3：義大利餐廳
```json
{
  "name": "馬可波羅義餐",
  "lat": 25.0250,
  "lng": 121.5600,
  "description": "精緻義大利料理",
  "type": "義大利式",
  "rating": 4.8,
  "hours": "12:00-23:30"
}
```

## 如何新增資料

### 方式 1：使用 API

發送 POST 請求到 `http://localhost:8000/add-shop`

```bash
curl -X POST "http://localhost:8000/add-shop?name=東京拉麵館&lat=25.0330&lng=121.5654&type=日式&rating=4.7&hours=11:00-22:00&description=道地日式豚骨拉麵"
```

### 方式 2：直接在 Firestore Console 新增
1. 進入 [Firebase Console](https://console.firebase.google.com/)
2. 選擇你的項目
3. 進入 Firestore Database
4. 創建 `shops` 集合（如果還沒有）
5. 手動新增文檔

## 應用支援的篩選

應用支援以下篩選條件：
- **食物類型**：日式、港式、中式、義大利式、美式、韓式
- **最低評分**：3星、4星、5星
- **搜尋範圍**：1-20 km（可由用戶調整滑桿）