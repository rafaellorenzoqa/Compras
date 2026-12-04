# Compras API

A REST API for managing purchases, built with Node.js, Express and JWT authentication, backed by an in-memory database (nothing to install besides Node packages).

## Description

A purchase is a list of products and quantities a user wants to buy. The API lets users register, log in, browse products and make purchases. Stock is validated and decremented atomically (all-or-nothing) on every purchase.

Code is organized in layers:

| Layer | Folder | Responsibility |
|---|---|---|
| Server | `src/server.js` | Express bootstrap, controller mounting, shutdown |
| Controllers | `src/controllers` | Route/method registration and HTTP handling |
| Middlewares | `src/middlewares` | JWT auth, request logging, error handling |
| Services | `src/services` | Business rules |
| Models | `src/models` | Entities and input validation |
| Repositories | `src/repositories` | Data access over the in-memory DB (`src/database`) |

Each layer writes its own tagged logs (e.g. `[Service:Purchase]`) to the console. Every request gets a `reqId` so you can trace it across layers. Set `LOG_LEVEL` to `debug`, `info`, `warn` or `error` (default `debug`).

## How to install

Requirements: Node.js 18+.

```bash
npm install
npm start        # or: npm run dev (auto-reload)
```

Optional environment variables:

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port |
| `JWT_SECRET` | `dev-secret-change-me` | JWT signing secret (change it outside development) |
| `JWT_EXPIRES_IN` | `1h` | Token lifetime |
| `LOG_LEVEL` | `debug` | Minimum log level |

## Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/health` | No | Health check |
| GET | `/docs` | No | Swagger UI |
| GET | `/docs/swagger.json` | No | Raw OpenAPI document |
| POST | `/auth/register` | No | Register a user |
| POST | `/auth/login` | No | Log in, returns a JWT |
| GET | `/products` | No | List products |
| GET | `/products/:id` | No | Get a product |
| POST | `/purchases` | Bearer | Make a purchase |
| GET | `/purchases` | Bearer | List your purchases |
| GET | `/purchases/:id` | Bearer | Get one of your purchases |

Example flow:

```bash
# 1. Login
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"alice123"}'

# 2. Purchase (use the token from step 1)
curl -X POST http://localhost:3000/purchases \
  -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" \
  -d '{"items":[{"productId":1,"quantity":2},{"productId":4,"quantity":1}]}'
```

Error responses use the shape `{ "error": "message", "details": [...] }`. Status codes: `400` validation, `401` auth, `404` not found, `409` duplicate email, `422` insufficient stock.

## Test data

Users (password in parentheses):

| Id | Name | Email | Password |
|---|---|---|---|
| 1 | Alice Silva | alice@example.com | alice123 |
| 2 | Bruno Costa | bruno@example.com | bruno123 |

Products: 8 grocery items (ids 1–8: Rice 5kg, Black Beans 1kg, Olive Oil 500ml, Coffee 500g, Milk 1L, Pasta 500g, Sugar 1kg, Dish Soap 500ml).

Purchases: one for Alice (2× Rice, 1× Coffee) and one for Bruno (3× Black Beans, 6× Milk).

## Important URLs

- API base: http://localhost:3000
- Swagger UI: http://localhost:3000/docs
- Health check: http://localhost:3000/health

## Final notes

- The database is in memory: all data (including registered users and purchases) is lost when the server restarts, and seed data is recreated.
- Passwords are hashed with bcrypt (`bcryptjs`); the hash is never returned by the API.
- Users can only see their own purchases.
- No automated tests are included by design.
