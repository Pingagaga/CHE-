# 前端 Dockerfile
FROM node:18-alpine

WORKDIR /app

# 複製 package.json 和 package-lock.json
COPY package*.json ./

# 安裝依賴
RUN npm install

# 複製源代碼
COPY . .

# 建置應用
RUN npm run build

# 使用 nginx 服務靜態文件
FROM nginx:alpine

# 複製建置好的文件到 nginx
COPY --from=0 /app/build /usr/share/nginx/html

# 複製 nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]