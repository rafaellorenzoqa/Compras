# Compras API - JSON Schema Conformance Test Report

- **Date:** 2026-12-03
- **Target:** http://localhost:3000 (swagger.json, OpenAPI 3.0.3)
- **Technique:** response-body JSON schema validation only (Ajv + ajv-formats, draft-07 semantics, formats checked, schemas taken literally from swagger.json)
- **Seed data used:** users alice@example.com/alice123; products 1-8; purchase id 1 (owner: alice)

## Summary

**21 tests executed: 21 PASS, 0 FAIL.**

## Test plan (all executed tests)

| ID | Operation | Expected status | Scenario | Result |
|---|---|---|---|---|
| TC01 | POST /auth/login | 200 | Login with valid seeded user (alice) | PASS |
| TC02 | GET /health | 200 | Health check | PASS |
| TC03 | POST /auth/register | 201 | Register new user | PASS |
| TC04 | POST /auth/register | 400 | Register with missing fields (name/password absent) | PASS |
| TC05 | POST /auth/register | 409 | Register with already registered email | PASS |
| TC06 | POST /auth/login | 400 | Login with missing password | PASS |
| TC07 | POST /auth/login | 401 | Login with wrong password | PASS |
| TC08 | GET /products | 200 | List products | PASS |
| TC09 | GET /products/{id} | 200 | Get existing product (id 1) | PASS |
| TC10 | GET /products/{id} | 400 | Get product with non-numeric id | PASS |
| TC11 | GET /products/{id} | 404 | Get non-existent product (id 9999) | PASS |
| TC12 | POST /purchases | 201 | Create purchase (product 3 x1, product 5 x2) | PASS |
| TC13 | POST /purchases | 400 | Create purchase with empty items array | PASS |
| TC14 | POST /purchases | 401 | Create purchase without token | PASS |
| TC15 | POST /purchases | 404 | Create purchase with non-existent product | PASS |
| TC16 | POST /purchases | 422 | Create purchase exceeding stock | PASS |
| TC17 | GET /purchases | 200 | List purchases of authenticated user | PASS |
| TC18 | GET /purchases | 401 | List purchases without token | PASS |
| TC19 | GET /purchases/{id} | 200 | Get own purchase (id 1, belongs to alice) | PASS |
| TC20 | GET /purchases/{id} | 401 | Get purchase without token | PASS |
| TC21 | GET /purchases/{id} | 404 | Get non-existent purchase (id 9999) | PASS |

### Not executed

- **GET /health -> 503**: swagger documents it with no body schema, and the status cannot be provoked without taking the API/database down (outside the scope of schema checking).

## Detailed results

### TC01 - POST /auth/login -> 200 (PASS)

*Login with valid seeded user (alice)*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "alice@example.com",
    "password": "alice123"
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "token": {
      "type": "string"
    },
    "tokenType": {
      "type": "string",
      "example": "Bearer"
    },
    "expiresIn": {
      "type": "string",
      "example": "1h"
    },
    "user": {
      "type": "object",
      "properties": {
        "id": {
          "type": "integer"
        },
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "createdAt": {
          "type": "string",
          "format": "date-time"
        }
      }
    }
  }
}
```

**3. Response body** (HTTP 200)

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoiYWxpY2VAZXhhbXBsZS5jb20iLCJpYXQiOjE3OTYyNTg0NDksImV4cCI6MTc5NjI2MjA0OX0.j9tdVSuZx0IKnfNh84yjZd33QPFpgI3exWIEX8ZCFJ8",
  "tokenType": "Bearer",
  "expiresIn": "1h",
  "user": {
    "id": 1,
    "name": "Alice Silva",
    "email": "alice@example.com",
    "createdAt": "2026-12-03T00:12:20.922Z"
  }
}
```

**4. Errors identified:** None

---

### TC02 - GET /health -> 200 (PASS)

*Health check*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/health",
  "headers": {},
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "status": {
      "type": "string",
      "example": "UP"
    },
    "uptimeSeconds": {
      "type": "integer"
    },
    "timestamp": {
      "type": "string",
      "format": "date-time"
    },
    "database": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string"
        },
        "type": {
          "type": "string",
          "example": "in-memory"
        }
      }
    }
  }
}
```

**3. Response body** (HTTP 200)

```json
{
  "status": "UP",
  "uptimeSeconds": 1732,
  "timestamp": "2026-12-03T00:40:49.393Z",
  "database": {
    "status": "UP",
    "type": "in-memory"
  }
}
```

**4. Errors identified:** None

---

### TC03 - POST /auth/register -> 201 (PASS)

*Register new user*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/auth/register",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "name": "Schema Tester",
    "email": "schema.test.1796258448958@example.com",
    "password": "tester123"
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3. Response body** (HTTP 201)

```json
{
  "id": 3,
  "name": "Schema Tester",
  "email": "schema.test.1796258448958@example.com",
  "createdAt": "2026-12-03T00:40:49.415Z"
}
```

**4. Errors identified:** None

---

### TC04 - POST /auth/register -> 400 (PASS)

*Register with missing fields (name/password absent)*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/auth/register",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "x@example.com"
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 400)

```json
{
  "error": "Validation failed",
  "details": [
    "name must have at least 2 characters",
    "password must have at least 6 characters"
  ]
}
```

**4. Errors identified:** None

---

### TC05 - POST /auth/register -> 409 (PASS)

*Register with already registered email*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/auth/register",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "name": "Alice Dup",
    "email": "alice@example.com",
    "password": "alice123"
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 409)

```json
{
  "error": "Email already registered"
}
```

**4. Errors identified:** None

---

### TC06 - POST /auth/login -> 400 (PASS)

*Login with missing password*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "alice@example.com"
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 400)

```json
{
  "error": "email and password are required"
}
```

**4. Errors identified:** None

---

### TC07 - POST /auth/login -> 401 (PASS)

*Login with wrong password*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/auth/login",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "alice@example.com",
    "password": "wrong-password"
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 401)

```json
{
  "error": "Invalid email or password"
}
```

**4. Errors identified:** None

---

### TC08 - GET /products -> 200 (PASS)

*List products*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products",
  "headers": {},
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer"
      },
      "name": {
        "type": "string"
      },
      "description": {
        "type": "string"
      },
      "price": {
        "type": "number",
        "example": 24.9
      },
      "stock": {
        "type": "integer"
      },
      "createdAt": {
        "type": "string",
        "format": "date-time"
      }
    }
  }
}
```

**3. Response body** (HTTP 200)

```json
[
  {
    "id": 1,
    "name": "Rice 5kg",
    "description": "Long grain white rice",
    "price": 24.9,
    "stock": 98,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 2,
    "name": "Black Beans 1kg",
    "description": "Carioca black beans",
    "price": 8.5,
    "stock": 147,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 3,
    "name": "Olive Oil 500ml",
    "description": "Extra virgin olive oil",
    "price": 39.9,
    "stock": 40,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 4,
    "name": "Coffee 500g",
    "description": "Roasted and ground coffee",
    "price": 18.75,
    "stock": 79,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 5,
    "name": "Milk 1L",
    "description": "Whole UHT milk",
    "price": 5.2,
    "stock": 194,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 6,
    "name": "Pasta 500g",
    "description": "Spaghetti pasta",
    "price": 4.99,
    "stock": 120,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 7,
    "name": "Sugar 1kg",
    "description": "Refined sugar",
    "price": 4.3,
    "stock": 90,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 8,
    "name": "Dish Soap 500ml",
    "description": "Neutral dish soap",
    "price": 2.99,
    "stock": 60,
    "createdAt": "2026-12-03T00:12:20.922Z"
  }
]
```

**4. Errors identified:** None

---

### TC09 - GET /products/{id} -> 200 (PASS)

*Get existing product (id 1)*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products/1",
  "headers": {},
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "name": {
      "type": "string"
    },
    "description": {
      "type": "string"
    },
    "price": {
      "type": "number",
      "example": 24.9
    },
    "stock": {
      "type": "integer"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3. Response body** (HTTP 200)

```json
{
  "id": 1,
  "name": "Rice 5kg",
  "description": "Long grain white rice",
  "price": 24.9,
  "stock": 98,
  "createdAt": "2026-12-03T00:12:20.922Z"
}
```

**4. Errors identified:** None

---

### TC10 - GET /products/{id} -> 400 (PASS)

*Get product with non-numeric id*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products/abc",
  "headers": {},
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 400)

```json
{
  "error": "Invalid product id"
}
```

**4. Errors identified:** None

---

### TC11 - GET /products/{id} -> 404 (PASS)

*Get non-existent product (id 9999)*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/products/9999",
  "headers": {},
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 404)

```json
{
  "error": "Product not found"
}
```

**4. Errors identified:** None

---

### TC12 - POST /purchases -> 201 (PASS)

*Create purchase (product 3 x1, product 5 x2)*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Authorization": "Bearer <JWT>",
    "Content-Type": "application/json"
  },
  "body": {
    "items": [
      {
        "productId": 3,
        "quantity": 1
      },
      {
        "productId": 5,
        "quantity": 2
      }
    ]
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "userId": {
      "type": "integer"
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "productId": {
            "type": "integer"
          },
          "name": {
            "type": "string"
          },
          "unitPrice": {
            "type": "number"
          },
          "quantity": {
            "type": "integer"
          },
          "subtotal": {
            "type": "number"
          }
        }
      }
    },
    "total": {
      "type": "number"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3. Response body** (HTTP 201)

```json
{
  "id": 3,
  "userId": 1,
  "items": [
    {
      "productId": 3,
      "name": "Olive Oil 500ml",
      "unitPrice": 39.9,
      "quantity": 1,
      "subtotal": 39.9
    },
    {
      "productId": 5,
      "name": "Milk 1L",
      "unitPrice": 5.2,
      "quantity": 2,
      "subtotal": 10.4
    }
  ],
  "total": 50.3,
  "createdAt": "2026-12-03T00:40:49.473Z"
}
```

**4. Errors identified:** None

---

### TC13 - POST /purchases -> 400 (PASS)

*Create purchase with empty items array*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Authorization": "Bearer <JWT>",
    "Content-Type": "application/json"
  },
  "body": {
    "items": []
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 400)

```json
{
  "error": "items must be a non-empty array"
}
```

**4. Errors identified:** None

---

### TC14 - POST /purchases -> 401 (PASS)

*Create purchase without token*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "items": [
      {
        "productId": 1,
        "quantity": 1
      }
    ]
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 401)

```json
{
  "error": "Missing Bearer token"
}
```

**4. Errors identified:** None

---

### TC15 - POST /purchases -> 404 (PASS)

*Create purchase with non-existent product*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Authorization": "Bearer <JWT>",
    "Content-Type": "application/json"
  },
  "body": {
    "items": [
      {
        "productId": 9999,
        "quantity": 1
      }
    ]
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 404)

```json
{
  "error": "Product 9999 not found"
}
```

**4. Errors identified:** None

---

### TC16 - POST /purchases -> 422 (PASS)

*Create purchase exceeding stock*

**1. Request sent**

```json
{
  "method": "POST",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Authorization": "Bearer <JWT>",
    "Content-Type": "application/json"
  },
  "body": {
    "items": [
      {
        "productId": 1,
        "quantity": 100000
      }
    ]
  }
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 422)

```json
{
  "error": "Insufficient stock for \"Rice 5kg\" (available: 98)"
}
```

**4. Errors identified:** None

---

### TC17 - GET /purchases -> 200 (PASS)

*List purchases of authenticated user*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases",
  "headers": {
    "Authorization": "Bearer <JWT>"
  },
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer"
      },
      "userId": {
        "type": "integer"
      },
      "items": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "productId": {
              "type": "integer"
            },
            "name": {
              "type": "string"
            },
            "unitPrice": {
              "type": "number"
            },
            "quantity": {
              "type": "integer"
            },
            "subtotal": {
              "type": "number"
            }
          }
        }
      },
      "total": {
        "type": "number"
      },
      "createdAt": {
        "type": "string",
        "format": "date-time"
      }
    }
  }
}
```

**3. Response body** (HTTP 200)

```json
[
  {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "productId": 1,
        "name": "Rice 5kg",
        "unitPrice": 24.9,
        "quantity": 2,
        "subtotal": 49.8
      },
      {
        "productId": 4,
        "name": "Coffee 500g",
        "unitPrice": 18.75,
        "quantity": 1,
        "subtotal": 18.75
      }
    ],
    "total": 68.55,
    "createdAt": "2026-12-03T00:12:20.922Z"
  },
  {
    "id": 3,
    "userId": 1,
    "items": [
      {
        "productId": 3,
        "name": "Olive Oil 500ml",
        "unitPrice": 39.9,
        "quantity": 1,
        "subtotal": 39.9
      },
      {
        "productId": 5,
        "name": "Milk 1L",
        "unitPrice": 5.2,
        "quantity": 2,
        "subtotal": 10.4
      }
    ],
    "total": 50.3,
    "createdAt": "2026-12-03T00:40:49.473Z"
  }
]
```

**4. Errors identified:** None

---

### TC18 - GET /purchases -> 401 (PASS)

*List purchases without token*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases",
  "headers": {},
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 401)

```json
{
  "error": "Missing Bearer token"
}
```

**4. Errors identified:** None

---

### TC19 - GET /purchases/{id} -> 200 (PASS)

*Get own purchase (id 1, belongs to alice)*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases/1",
  "headers": {
    "Authorization": "Bearer <JWT>"
  },
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer"
    },
    "userId": {
      "type": "integer"
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "productId": {
            "type": "integer"
          },
          "name": {
            "type": "string"
          },
          "unitPrice": {
            "type": "number"
          },
          "quantity": {
            "type": "integer"
          },
          "subtotal": {
            "type": "number"
          }
        }
      }
    },
    "total": {
      "type": "number"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    }
  }
}
```

**3. Response body** (HTTP 200)

```json
{
  "id": 1,
  "userId": 1,
  "items": [
    {
      "productId": 1,
      "name": "Rice 5kg",
      "unitPrice": 24.9,
      "quantity": 2,
      "subtotal": 49.8
    },
    {
      "productId": 4,
      "name": "Coffee 500g",
      "unitPrice": 18.75,
      "quantity": 1,
      "subtotal": 18.75
    }
  ],
  "total": 68.55,
  "createdAt": "2026-12-03T00:12:20.922Z"
}
```

**4. Errors identified:** None

---

### TC20 - GET /purchases/{id} -> 401 (PASS)

*Get purchase without token*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases/1",
  "headers": {},
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 401)

```json
{
  "error": "Missing Bearer token"
}
```

**4. Errors identified:** None

---

### TC21 - GET /purchases/{id} -> 404 (PASS)

*Get non-existent purchase (id 9999)*

**1. Request sent**

```json
{
  "method": "GET",
  "url": "http://localhost:3000/purchases/9999",
  "headers": {
    "Authorization": "Bearer <JWT>"
  },
  "body": null
}
```

**2. Expected JSON Schema**

```json
{
  "type": "object",
  "properties": {
    "error": {
      "type": "string"
    },
    "details": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
```

**3. Response body** (HTTP 404)

```json
{
  "error": "Purchase not found"
}
```

**4. Errors identified:** None

---

## Observations

- No schema violations or status-code mismatches were found in any executed test.
- The swagger schemas declare no `required` properties and no `additionalProperties: false`, so the validation is permissive by design: a response missing fields (e.g. no `id`) or carrying extra fields would still pass. Tightening the swagger would make this check stricter.
- The JWT in responses is truncated/masked only in request headers; response bodies are shown as received.
