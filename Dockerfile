# syntax=docker/dockerfile:1
# 多阶段构建 → Next.js standalone 轻量 Node 镜像（交给 Dokploy / docker compose）
# 包管理器：pnpm（版本由 package.json 的 packageManager 字段经 corepack 固定）

FROM node:24-alpine AS base
RUN corepack enable

# ---- 依赖（在容器内安装，sharp 会为 alpine/musl 平台编译） ----
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# ---- 构建（此阶段读 content/ 做 SSG） ----
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

# ---- 运行 ----
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000 HOSTNAME=0.0.0.0
CMD ["node", "server.js"]
