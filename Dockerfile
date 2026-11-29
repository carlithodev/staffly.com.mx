# Staffly: Next.js 16 server (not a static export: section routes need it).

# 1) Install dependencies and build.
FROM node:24-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2) Run. Same files as the build (next.config.ts imports src/lib/sections at start).
FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000
# Owned by the unprivileged user: Next writes its cache to .next/cache at runtime.
COPY --from=build --chown=node:node /app ./
USER node
EXPOSE 3000
CMD ["node_modules/.bin/next", "start"]
