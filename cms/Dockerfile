FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat su-exec

FROM base AS deps
WORKDIR /app/cms
COPY cms/package.json cms/package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app/cms
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/cms/node_modules ./node_modules
COPY cms ./
COPY public /app/public
COPY shared /app/shared
COPY src/content/privacy.md src/content/tos.md /app/src/content/
RUN npm run build

FROM base AS runner
WORKDIR /app/cms
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 --ingroup nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/cms/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/cms/.next/static ./.next/static
COPY --chown=root:root cms/docker-entrypoint.sh /usr/local/bin/web-and-wolf-cms-entrypoint
RUN mkdir -p public media && chown -R nextjs:nodejs public media
RUN chmod 0755 /usr/local/bin/web-and-wolf-cms-entrypoint
EXPOSE 3000
ENTRYPOINT ["/usr/local/bin/web-and-wolf-cms-entrypoint"]
CMD ["node", "server.js"]
