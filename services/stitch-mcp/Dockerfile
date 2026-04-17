# Lightweight Node image for Stitch MCP on Cloud Run
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

USER node

EXPOSE 8001

CMD ["node", "server.js"]
