# WikiLock

Русскоязычный каталог героев и предметов Deadlock.

## Запуск

Нужен Node.js версии 22.22 или новее.

```bash
npm install
```

Проверка и production-сборка:

```bash
npm run dev
npm run typecheck
npm run build
npm start
```

## Docker

```bash
docker build -t wikilock .
docker run -p 3000:3000 wikilock
```
