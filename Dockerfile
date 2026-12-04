# Сборка приложения wikilock
FROM node:24-alpine AS wikilock-build
WORKDIR /wikilock
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Образ для запуска wikilock
FROM node:24-alpine
LABEL org.opencontainers.image.title="wikilock"
WORKDIR /wikilock
ENV NODE_ENV=production
ENV PORT=3000
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=wikilock-build /wikilock/build ./build
EXPOSE 3000
CMD ["npm", "run", "start"]