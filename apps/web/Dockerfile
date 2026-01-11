FROM oven/bun:1 AS base

# Builder stage for turbo prune
FROM base AS builder
WORKDIR /app
COPY . .
RUN bun install -g turbo
RUN turbo prune web --docker

# Installer stage
FROM base AS installer
WORKDIR /app

# Add dependencies
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/bun.lock ./bun.lock
RUN bun install --frozen-lockfile

# Build the project
COPY --from=builder /app/out/full/ .
ENV NODE_ENV=production
RUN bun run turbo run build --filter=web

# Runner stage
FROM nginx:alpine AS runner
COPY --from=installer /app/apps/web/dist /usr/share/nginx/html
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
