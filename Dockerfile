# front--golang-online-market/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

COPY . .

EXPOSE 5173

# --host 0.0.0.0 , чтобы сервер был доступен извне контейнера (из браузера)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]