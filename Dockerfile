# Keep the Node version the same as .nvmrc: a lock file written by one npm major
# can fail `npm ci` on another.
FROM node:24-alpine AS builder
WORKDIR /app

ENV HUSKY=0 \
    STORYBOOK_DISABLE_TELEMETRY=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build-storybook

# Runs as uid 101 and listens on 8080
FROM nginxinc/nginx-unprivileged:1.30.6-alpine AS runner

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/storybook-static /usr/share/nginx/html

EXPOSE 8080
