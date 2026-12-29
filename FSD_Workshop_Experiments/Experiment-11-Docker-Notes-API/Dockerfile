FROM node:24-alpine

WORKDIR /app

# Copy the package files first so Docker can cache the install step
COPY package*.json ./
RUN npm ci --omit=dev

COPY server.js ./

ENV PORT=3000
EXPOSE 3000

USER node
CMD ["node", "server.js"]
