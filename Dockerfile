FROM node:24-alpine
WORKDIR /app
ENV HOST=0.0.0.0 NODE_ENV=production
COPY package.json Inter-LICENSE.txt ./
COPY public/ ./public/
COPY server/ ./server/
CMD ["node", "server/start.mjs"]
