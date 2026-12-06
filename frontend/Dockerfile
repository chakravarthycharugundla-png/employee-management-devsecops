# Stage 1: Build React application
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# Stage 2: Production Nginx server
FROM nginx:alpine AS production

COPY --from=builder /app/dist /usr/share/nginx/html

# Custom reverse proxy and HTTPS configuration
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]
