# ---- Build deps ----
FROM node:24-alpine AS deps
RUN corepack enable && corepack prepare pnpm@10.15.0 --activate
RUN apk add --no-cache openssl
WORKDIR /app
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

# ---- Build ----
FROM node:24-alpine AS builder
RUN corepack enable && corepack prepare pnpm@10.15.0 --activate
RUN apk add --no-cache openssl
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm prisma:generate
RUN pnpm build

# ---- Runtime ----
FROM node:24-alpine AS runner
RUN corepack enable && corepack prepare pnpm@10.15.0 --activate
RUN apk add --no-cache openssl
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma
ENV PORT=3000
EXPOSE 3000
CMD ["pnpm","start"]
