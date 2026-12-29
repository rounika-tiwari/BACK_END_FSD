# Stage 1: build the React app
FROM node:24-alpine AS client
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Stage 2: Express server with the built client
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY server ./server
COPY --from=client /app/client/dist ./client/dist

EXPOSE 5000
USER node
CMD ["node", "server/server.js"]
