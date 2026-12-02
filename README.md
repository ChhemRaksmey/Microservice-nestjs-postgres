# NestJS Microservices + PostgreSQL (single node_modules)

```
Client ──HTTP──> api-gateway (:3000) ──TCP──> users-service (:3001) ──> PostgreSQL (:5432)
```

## Structure
```
apps/
  api-gateway/     # HTTP REST entry point
  users-service/   # TCP microservice + TypeORM
package.json       # ONE package.json / ONE node_modules for all apps
nest-cli.json      # Nest monorepo config
```

## Option A: Everything in Docker
```bash
docker compose up --build
```

## Option B: Local dev
```bash
docker compose up -d postgres
cp .env.example .env
npm install            # only once, for all apps
npm run start:all      # runs users-service + api-gateway together
```
Or run separately: `npm run start:users` and `npm run start:gateway`.

## Try it
```bash
curl -X POST localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Sok","email":"sok@example.com"}'
curl localhost:3000/users
```

## Add a new microservice
```bash
npx nest generate app orders-service
```
Then add its client in `apps/api-gateway/src/app.module.ts` and a service in `docker-compose.yml`.

> `synchronize: true` is for development only; use migrations in production.
