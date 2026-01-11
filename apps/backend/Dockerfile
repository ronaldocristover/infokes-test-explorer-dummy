FROM oven/bun:1 AS base

FROM base AS builder
WORKDIR /app
COPY . .
RUN bun install -g turbo
RUN turbo prune backend --docker

FROM base AS installer
WORKDIR /app

COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/bun.lock ./bun.lock
RUN bun install --frozen-lockfile

COPY --from=builder /app/out/full/ .
WORKDIR /app/apps/backend
RUN bun run prisma generate

WORKDIR /app

RUN bun run turbo run build --filter=backend

FROM base AS runner
WORKDIR /app

COPY --from=installer /app .

WORKDIR /app/apps/backend

EXPOSE 3000

CMD ["bun", "run", "src/index.ts"]
