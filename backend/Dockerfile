
# Stage 1: Build dependencies
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY src ./src


# Stage 2: Production runtime
FROM node:24-alpine AS production

ENV NODE_ENV=production
ENV PORT=5000
ENV DB_PATH=/app/data/employees.db

WORKDIR /app

# Remove npm and npx from production image.
# Runtime only requires Node.js.
RUN rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/bin/npm \
    /usr/local/bin/npx

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/src ./src
COPY --from=builder /app/package*.json ./

RUN mkdir -p /app/data && chown -R node:node /app

USER node

EXPOSE 5000

CMD ["node", "src/server.js"]

