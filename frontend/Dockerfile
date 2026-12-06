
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

# Create writable directories for non-root Nginx
RUN mkdir -p /tmp/nginx/client_temp \
    /tmp/nginx/proxy_temp \
    /tmp/nginx/fastcgi_temp \
    /tmp/nginx/uwsgi_temp \
    /tmp/nginx/scgi_temp \
    && chown -R nginx:nginx /var/cache/nginx /tmp/nginx \
    && touch /tmp/nginx.pid \
    && chown nginx:nginx /tmp/nginx.pid

# Configure Nginx to use unprivileged ports and writable PID path
RUN sed -i 's/listen 80;/listen 8080;/; s/listen 443 ssl;/listen 8443 ssl;/' /etc/nginx/conf.d/default.conf \
    && sed -i 's|/run/nginx.pid|/tmp/nginx.pid|' /etc/nginx/nginx.conf

EXPOSE 8080 8443

# Run as non-root user
USER nginx

CMD ["nginx", "-g", "daemon off;"]
