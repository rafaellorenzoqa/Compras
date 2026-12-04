# Relatório de conformidade de JSON Schema: Pedidos

- **URL da API:** http://localhost:3000
- **Swagger:** swagger.json (OpenAPI 3.0.3)
- **Dados no banco:** Produtos e Usuários
- **Arquivo com dados de teste:** README.md
- **Executado em:** 03/12/2026, 22:00:39

## Resumo

22 variações documentadas, 22 testes: **21 conforme**, **0 não conforme**, 0 não verificado, 1 não executado, 0 erro de execução. 0 teste(s) com avisos.

| ID | Operação | Status esperado | Status recebido | Resultado | Erros | Avisos |
|---|---|---|---|---|---|---|
| CT01 | `GET /health` | 200 | 200 | conforme | 0 | 0 |
| CT02 | `GET /health` | 503 | - | não executado | 0 | 0 |
| CT03 | `POST /auth/register` | 201 | 201 | conforme | 0 | 0 |
| CT04 | `POST /auth/register` | 400 | 400 | conforme | 0 | 0 |
| CT05 | `POST /auth/register` | 409 | 409 | conforme | 0 | 0 |
| CT06 | `POST /auth/login` | 200 | 200 | conforme | 0 | 0 |
| CT07 | `POST /auth/login` | 400 | 400 | conforme | 0 | 0 |
| CT08 | `POST /auth/login` | 401 | 401 | conforme | 0 | 0 |
| CT09 | `GET /products` | 200 | 200 | conforme | 0 | 0 |
| CT10 | `GET /products/{id}` | 200 | 200 | conforme | 0 | 0 |
| CT11 | `GET /products/{id}` | 400 | 400 | conforme | 0 | 0 |
| CT12 | `GET /products/{id}` | 404 | 404 | conforme | 0 | 0 |
| CT13 | `GET /purchases` | 200 | 200 | conforme | 0 | 0 |
| CT14 | `GET /purchases` | 401 | 401 | conforme | 0 | 0 |
| CT15 | `POST /purchases` | 201 | 201 | conforme | 0 | 0 |
| CT16 | `POST /purchases` | 400 | 400 | conforme | 0 | 0 |
| CT17 | `POST /purchases` | 401 | 401 | conforme | 0 | 0 |
| CT18 | `POST /purchases` | 404 | 404 | conforme | 0 | 0 |
| CT19 | `POST /purchases` | 422 | 422 | conforme | 0 | 0 |
| CT20 | `GET /purchases/{id}` | 200 | 200 | conforme | 0 | 0 |
| CT21 | `GET /purchases/{id}` | 401 | 401 | conforme | 0 | 0 |
| CT22 | `GET /purchases/{id}` | 404 | 404 | conforme | 0 | 0 |

## Testes

### CT01: GET /health → 200 (Health check)

**Resultado:** conforme · status recebido 200 · 4 ms

*Como o status foi provocado:* API de pé

**1) Requisição enviada**

```http
GET http://localhost:3000/health
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "status": "UP",
  "uptimeSeconds": 74,
  "timestamp": "2026-12-04T01:00:39.274Z",
  "database": {
    "status": "UP",
    "type": "in-memory"
  }
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT02: GET /health → 503

**Resultado:** não executado

**1) Requisição enviada**

```http
(não executado: Não há como deixar a API insalubre de forma controlada sem alterar a aplicação)
```

**2) JSON Schema esperado**

```json
(o Swagger não documenta schema para este status: espera-se corpo vazio)
```

**3) JSON recebido no corpo da resposta**

```json
(nenhuma resposta: requisição não executada)
```

**4) Possíveis erros identificados**

Nenhum.

### CT03: POST /auth/register → 201 (Cadastro de usuário novo)

**Resultado:** conforme · status recebido 201 · 70 ms

*Como o status foi provocado:* E-mail único via timestamp

**1) Requisição enviada**

```http
POST http://localhost:3000/auth/register
Content-Type: application/json

{
  "name": "Teste Schema",
  "email": "teste17963460392770@example.com",
  "password": "senha123"
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "id": 3,
  "name": "Teste Schema",
  "email": "teste17963460392770@example.com",
  "createdAt": "2026-12-04T01:00:39.345Z"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT04: POST /auth/register → 400 (Cadastro sem campos obrigatórios)

**Resultado:** conforme · status recebido 400 · 5 ms

*Como o status foi provocado:* Corpo vazio

**1) Requisição enviada**

```http
POST http://localhost:3000/auth/register
Content-Type: application/json

{}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Validation failed",
  "details": [
    "name must have at least 2 characters",
    "email is invalid",
    "password must have at least 6 characters"
  ]
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT05: POST /auth/register → 409 (Cadastro com e-mail já existente)

**Resultado:** conforme · status recebido 409 · 70 ms

*Como o status foi provocado:* E-mail da Alice (seed)

**1) Requisição enviada**

```http
POST http://localhost:3000/auth/register
Content-Type: application/json

{
  "name": "Alice Silva",
  "email": "alice@example.com",
  "password": "alice123"
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Email already registered"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT06: POST /auth/login → 200 (Login válido)

**Resultado:** conforme · status recebido 200 · 21 ms

*Como o status foi provocado:* Credenciais da Alice

**1) Requisição enviada**

```http
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "alice@example.com",
  "password": "alice123"
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoiYWxpY2VAZXhhbXBsZS5jb20iLCJpYXQiOjE3OTYzNDYwMzksImV4cCI6MTc5NjM0OTYzOX0.K019POF8K7Q7Iv2nc_AXV2_VgBQTZ3gvR8-qBdFOmVA",
  "tokenType": "Bearer",
  "expiresIn": "1h",
  "user": {
    "id": 1,
    "name": "Alice Silva",
    "email": "alice@example.com",
    "createdAt": "2026-12-04T00:59:30.853Z"
  }
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT07: POST /auth/login → 400 (Login sem campos)

**Resultado:** conforme · status recebido 400 · 3 ms

*Como o status foi provocado:* Corpo vazio

**1) Requisição enviada**

```http
POST http://localhost:3000/auth/login
Content-Type: application/json

{}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "email and password are required"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT08: POST /auth/login → 401 (Login com senha errada)

**Resultado:** conforme · status recebido 401 · 21 ms

*Como o status foi provocado:* Senha incorreta da Alice

**1) Requisição enviada**

```http
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "alice@example.com",
  "password": "senhaerrada"
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Invalid email or password"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT09: GET /products → 200 (Listar produtos)

**Resultado:** conforme · status recebido 200 · 3 ms

*Como o status foi provocado:* Sem parâmetros

**1) Requisição enviada**

```http
GET http://localhost:3000/products
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
[
  {
    "id": 1,
    "name": "Rice 5kg",
    "description": "Long grain white rice",
    "price": 24.9,
    "stock": 98,
    "createdAt": "2026-12-04T00:59:30.853Z"
  },
  {
    "id": 2,
    "name": "Black Beans 1kg",
    "description": "Carioca black beans",
    "price": 8.5,
    "stock": 147,
    "createdAt": "2026-12-04T00:59:30.853Z"
  },
  {
    "id": 3,
    "name": "Olive Oil 500ml",
    "description": "Extra virgin olive oil",
    "price": 39.9,
    "stock": 40,
    "createdAt": "2026-12-04T00:59:30.853Z"
  },
  {
    "id": 4,
    "name": "Coffee 500g",
    "description": "Roasted and ground coffee",
    "price": 18.75,
    "stock": 79,
    "createdAt": "2026-12-04T00:59:30.853Z"
  },
  {
    "id": 5,
    "name": "Milk 1L",
    "description": "Whole UHT milk",
    "price": 5.2,
    "stock": 194,
    "createdAt": "2026-12-04T00:59:30.853Z"
  },
  {
    "id": 6,
    "name": "Pasta 500g",
    "description": "Spaghetti pasta",
    "price": 4.99,
    "stock": 120,
    "createdAt": "2026-12-04T00:59:30.853Z"
  },
  {
    "id": 7,
    "name": "Sugar 1kg",
    "description": "Refined sugar",
    "price": 4.3,
    "stock": 90,
    "createdAt": "2026-12-04T00:59:30.853Z"
  },
  {
    "id": 8,
    "name": "Dish Soap 500ml",
    "description": "Neutral dish soap",
    "price": 2.99,
    "stock": 60,
    "createdAt": "2026-12-04T00:59:30.853Z"
  }
]
```

**4) Possíveis erros identificados**

Nenhum.

### CT10: GET /products/{id} → 200 (Produto existente)

**Resultado:** conforme · status recebido 200 · 2 ms

*Como o status foi provocado:* ID 1 (Rice 5kg)

**1) Requisição enviada**

```http
GET http://localhost:3000/products/1
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "id": 1,
  "name": "Rice 5kg",
  "description": "Long grain white rice",
  "price": 24.9,
  "stock": 98,
  "createdAt": "2026-12-04T00:59:30.853Z"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT11: GET /products/{id} → 400 (ID inválido)

**Resultado:** conforme · status recebido 400 · 2 ms

*Como o status foi provocado:* ID não numérico

**1) Requisição enviada**

```http
GET http://localhost:3000/products/abc
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Invalid product id"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT12: GET /products/{id} → 404 (Produto inexistente)

**Resultado:** conforme · status recebido 404 · 1 ms

*Como o status foi provocado:* ID 999999

**1) Requisição enviada**

```http
GET http://localhost:3000/products/999999
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Product not found"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT13: GET /purchases → 200 (Listar compras da Alice)

**Resultado:** conforme · status recebido 200 · 4 ms

*Como o status foi provocado:* Token válido

**1) Requisição enviada**

```http
GET http://localhost:3000/purchases
Authorization: Bearer eyJhbGciOiJIUzI1N…
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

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
    "createdAt": "2026-12-04T00:59:30.853Z"
  }
]
```

**4) Possíveis erros identificados**

Nenhum.

### CT14: GET /purchases → 401 (Listar sem token)

**Resultado:** conforme · status recebido 401 · 1 ms

*Como o status foi provocado:* Sem Authorization

**1) Requisição enviada**

```http
GET http://localhost:3000/purchases
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Missing Bearer token"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT15: POST /purchases → 201 (Compra válida)

**Resultado:** conforme · status recebido 201 · 82 ms

*Como o status foi provocado:* 1 unidade do produto 1 com token da Alice

**1) Requisição enviada**

```http
POST http://localhost:3000/purchases
Authorization: Bearer eyJhbGciOiJIUzI1N…
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "id": 3,
  "userId": 1,
  "items": [
    {
      "productId": 1,
      "name": "Rice 5kg",
      "unitPrice": 24.9,
      "quantity": 1,
      "subtotal": 24.9
    }
  ],
  "total": 24.9,
  "createdAt": "2026-12-04T01:00:39.485Z"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT16: POST /purchases → 400 (Compra sem itens)

**Resultado:** conforme · status recebido 400 · 2 ms

*Como o status foi provocado:* Corpo vazio

**1) Requisição enviada**

```http
POST http://localhost:3000/purchases
Authorization: Bearer eyJhbGciOiJIUzI1N…
Content-Type: application/json

{}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "items must be a non-empty array"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT17: POST /purchases → 401 (Compra sem token)

**Resultado:** conforme · status recebido 401 · 1 ms

*Como o status foi provocado:* Sem Authorization

**1) Requisição enviada**

```http
POST http://localhost:3000/purchases
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Missing Bearer token"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT18: POST /purchases → 404 (Compra de produto inexistente)

**Resultado:** conforme · status recebido 404 · 1 ms

*Como o status foi provocado:* productId 999999

**1) Requisição enviada**

```http
POST http://localhost:3000/purchases
Authorization: Bearer eyJhbGciOiJIUzI1N…
Content-Type: application/json

{
  "items": [
    {
      "productId": 999999,
      "quantity": 1
    }
  ]
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Product 999999 not found"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT19: POST /purchases → 422 (Estoque insuficiente)

**Resultado:** conforme · status recebido 422 · 2 ms

*Como o status foi provocado:* Quantidade 100000 (estoque do produto 1 é 100)

**1) Requisição enviada**

```http
POST http://localhost:3000/purchases
Authorization: Bearer eyJhbGciOiJIUzI1N…
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 100000
    }
  ]
}
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Insufficient stock for \"Rice 5kg\" (available: 97)"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT20: GET /purchases/{id} → 200 (Compra da Alice)

**Resultado:** conforme · status recebido 200 · 1 ms

*Como o status foi provocado:* Compra id 1 (seed da Alice)

**1) Requisição enviada**

```http
GET http://localhost:3000/purchases/1
Authorization: Bearer eyJhbGciOiJIUzI1N…
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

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
  "createdAt": "2026-12-04T00:59:30.853Z"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT21: GET /purchases/{id} → 401 (Sem token)

**Resultado:** conforme · status recebido 401 · 1 ms

*Como o status foi provocado:* Sem Authorization

**1) Requisição enviada**

```http
GET http://localhost:3000/purchases/1
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Missing Bearer token"
}
```

**4) Possíveis erros identificados**

Nenhum.

### CT22: GET /purchases/{id} → 404 (Compra inexistente)

**Resultado:** conforme · status recebido 404 · 1 ms

*Como o status foi provocado:* ID 999999

**1) Requisição enviada**

```http
GET http://localhost:3000/purchases/999999
Authorization: Bearer eyJhbGciOiJIUzI1N…
```

**2) JSON Schema esperado**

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

**3) JSON recebido no corpo da resposta**

```json
{
  "error": "Purchase not found"
}
```

**4) Possíveis erros identificados**

Nenhum.

## Requisições de preparação

Executadas só para obter dados (ex.: token); não são verificações de schema.

- PREP01: `POST http://localhost:3000/auth/login` → 200
