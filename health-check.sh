#!/bin/bash

# 健康檢查腳本

echo "🔍 檢查應用健康狀態..."

# 檢查後端
echo "檢查後端服務..."
if curl -s http://localhost:8000/docs > /dev/null; then
    echo "✅ 後端服務正常"
else
    echo "❌ 後端服務異常"
fi

# 檢查前端
echo "檢查前端服務..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ 前端服務正常"
else
    echo "❌ 前端服務異常"
fi

# 檢查 Firebase 配置
echo "檢查 Firebase 配置..."
if [ -f "backend/keys/*.json" ]; then
    echo "✅ Firebase 金鑰存在"
else
    echo "❌ Firebase 金鑰缺失"
fi

# 檢查環境變數
echo "檢查環境變數..."
if [ -f "frontend/.env" ] && [ -f "backend/.env" ]; then
    echo "✅ 環境變數配置完成"
else
    echo "❌ 環境變數配置不完整"
fi

echo "🏁 健康檢查完成"