# Report – Disallowed HTTP verb tests (expected: 405 Method Not Allowed)

- API: http://localhost:3000 (health check GET /health → 200 UP)
- Date: 2026-12-03
- Auth: protected endpoints were called with a valid Bearer token (login as alice@example.com)
- Rule applied: one non-documented verb per endpoint, no other test technique.

## Results

| # | Endpoint | Documented verb(s) | Verb used | Expected | Actual status | Actual body | Result |
|---|----------|--------------------|-----------|----------|---------------|-------------|--------|
| 1 | /health | GET | POST | 405 | **404 Not Found** | `{"error":"Route not found"}` | ❌ FAIL |
| 2 | /auth/register | POST | GET | 405 | **404 Not Found** | `{"error":"Route not found"}` | ❌ FAIL |
| 3 | /auth/login | POST | GET | 405 | **404 Not Found** | `{"error":"Route not found"}` | ❌ FAIL |
| 4 | /products | GET | POST | 405 | **404 Not Found** | `{"error":"Route not found"}` | ❌ FAIL |
| 5 | /products/1 | GET | DELETE | 405 | **404 Not Found** | `{"error":"Route not found"}` | ❌ FAIL |
| 6 | /purchases | GET, POST | PUT | 405 | **404 Not Found** | `{"error":"Route not found"}` | ❌ FAIL |
| 7 | /purchases/1 | GET | PATCH | 405 | **404 Not Found** | `{"error":"Route not found"}` | ❌ FAIL |

No response included an `Allow` header.

## Summary

- 0 of 7 requests returned 405; **all 7 returned 404 Not Found**.
- The routes themselves exist (e.g. GET /health returns 200), so the API treats an unsupported verb on an existing path as an unknown route (generic `notFound` handler) instead of answering 405 Method Not Allowed with an `Allow` header.
