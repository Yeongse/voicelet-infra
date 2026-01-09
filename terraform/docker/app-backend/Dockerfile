FROM node:24-alpine

WORKDIR /app

RUN npm install -g typescript
COPY package*.json ./
RUN npm ci

COPY . .
RUN npx tsc

CMD ["node", "dist/main.js"]
