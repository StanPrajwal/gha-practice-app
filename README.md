# gha-practice-app

A small Node.js + TypeScript (Express) API used to practice GitHub Actions.

## Requirements

- Node.js 20+ (see `.nvmrc`)

## Setup

```bash
npm ci
```

## Scripts

| Command                 | What it does                                |
| ----------------------- | ------------------------------------------- |
| `npm run dev`           | Run with hot reload (tsx)                   |
| `npm run build`         | Compile TypeScript to `dist/`               |
| `npm start`             | Run the compiled app                        |
| `npm run typecheck`     | Type-check without emitting                 |
| `npm run lint`          | ESLint                                      |
| `npm run format:check`  | Prettier check (fails if files unformatted) |
| `npm test`              | Run tests (Vitest)                          |
| `npm run test:coverage` | Tests with coverage report in `coverage/`   |

## Endpoints

| Method | Path                | Example response                        |
| ------ | ------------------- | --------------------------------------- |
| GET    | `/`                 | `{ "message": "Hello ..." }`            |
| GET    | `/health`           | `{ "status": "ok", "uptime": 1.23 }`    |
| GET    | `/version`          | `{ "version": "dev", "commit": "..." }` |
| GET    | `/calc/:op?a=1&b=2` | `{ "op": "add", "result": 3 }`          |

`:op` is one of `add`, `subtract`, `multiply`, `divide`.
`/version` reads the `APP_VERSION` and `GIT_SHA` environment variables.

## Docker

```bash
docker build -t gha-practice-app .
docker run -p 3000:3000 gha-practice-app
```
