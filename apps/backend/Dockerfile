FROM node:22

ENV PORT=8080
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /src

# 安裝 Chromium、中文字體、OpenSSL
RUN apt-get update && apt-get install -y \
    chromium \
    fonts-wqy-zenhei \
    openssl \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# 先複製 package 檔案
COPY package*.json ./

# 用 --ignore-scripts 跳過所有 postinstall（包含 prisma generate）
RUN npm install --ignore-scripts

# 複製全部原始碼（這時候 prisma schema 才會進來）
COPY . .

# 現在才執行 prisma generate
RUN npx prisma generate

# 建置
RUN npm run build

EXPOSE 8080

CMD ["npm", "run", "start"]