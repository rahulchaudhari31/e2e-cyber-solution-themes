# syntax=docker/dockerfile:1
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_SITE_URL=https://www.e2ecybersolutions.com
ENV VITE_SITE_URL=$VITE_SITE_URL
RUN npm run build

FROM node:20-alpine AS server-deps
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci --omit=dev

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5000
COPY --from=server-deps /app/server/node_modules ./server/node_modules
COPY server ./server
COPY --from=build /app/dist ./dist
EXPOSE 5000
CMD ["node", "server/index.js"]
