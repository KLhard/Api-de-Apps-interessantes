# 📱 App Library API

> API REST moderna, escalável e bem documentada para uma biblioteca de aplicativos curada. Construída com **Node.js**, **Express** e **TypeScript**.

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-4.19-000000?logo=express)](https://expressjs.com/)
[![Swagger](https://img.shields.io/badge/Swagger-OpenAPI%203.0-85EA2D?logo=swagger)](http://localhost:3000/api/docs)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🚀 Funcionalidades

| Feature | Descrição |
|---|---|
| 📦 **35+ apps mockados** | Distribuídos entre 10 categorias com dados reais |
| 🔍 **Busca avançada** | Por nome, descrição ou tags |
| 🗂️ **Filtros** | Plataforma, nota mínima, gratuidade |
| 📄 **Paginação** | Em todas as rotas de listagem |
| ⭐ **Favoritos** | Sistema por sessão em memória |
| 🤖 **Recomendações** | Por categoria com cross-category |
| ⚡ **Cache** | In-memory com TTL e GC automático |
| 📖 **Swagger** | Documentação interativa completa |
| 🛡️ **Error handling** | Middleware global com respostas padronizadas |
| 📊 **Stats & Health** | Endpoints de monitoramento |

---

## 📋 Pré-requisitos

- **Node.js** >= 18.x
- **npm** >= 9.x

---

## ⚙️ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/app-library-api.git
cd app-library-api

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
```

---

## ▶️ Como Rodar

```bash
# Desenvolvimento (com hot-reload via nodemon)
npm run dev

# Build para produção
npm run build

# Produção (após build)
npm start
```

O servidor iniciará em: `http://localhost:3000`

**Documentação Swagger:** `http://localhost:3000/api/docs`

---

## 🗂️ Estrutura de Pastas

```
app-library-api/
├── src/
│   ├── app.ts                  # Entry point — configura Express e inicia servidor
│   ├── config/
│   │   └── swagger.config.ts   # Configuração Swagger/OpenAPI 3.0
│   ├── controllers/
│   │   ├── app.controller.ts   # HTTP handlers para /apps
│   │   ├── category.controller.ts
│   │   └── favorites.controller.ts
│   ├── data/
│   │   ├── apps.data.ts        # 35+ apps mockados (banco de dados local)
│   │   └── categories.data.ts  # 10 categorias com metadados
│   ├── middlewares/
│   │   ├── error.middleware.ts # Handler global de erros + 404
│   │   └── logger.middleware.ts # Logger HTTP customizado
│   ├── routes/
│   │   ├── index.ts            # Router principal + /health + /stats
│   │   ├── app.routes.ts
│   │   ├── category.routes.ts
│   │   ├── favorites.routes.ts
│   │   └── recommendation.routes.ts
│   ├── services/
│   │   ├── app.service.ts      # Toda a lógica de negócio dos apps
│   │   ├── category.service.ts
│   │   └── favorites.service.ts
│   ├── types/
│   │   └── index.ts            # Interfaces e types TypeScript
│   └── utils/
│       ├── cache.util.ts       # Cache in-memory com TTL
│       ├── favorites.store.ts  # Store de favoritos em memória
│       ├── pagination.util.ts  # Extração e validação de paginação
│       └── response.util.ts    # Helpers para respostas padronizadas
├── .env                        # Variáveis de ambiente
├── nodemon.json                # Configuração do Nodemon
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔗 Endpoints

### Base URL: `http://localhost:3000/api/v1`

#### Apps

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/apps` | Lista todos os apps |
| `GET` | `/apps/:id` | Detalhes de um app |
| `GET` | `/apps/search?q=` | Busca por nome/tag |
| `GET` | `/apps/top-rated` | Apps com nota ≥ 4.5 |
| `GET` | `/apps/free` | Apenas apps gratuitos |
| `GET` | `/apps/category/:category` | Apps por categoria |

#### Categories

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/categories` | Lista todas as categorias |
| `GET` | `/categories/:slug` | Detalhes de uma categoria |

#### Favorites

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/favorites` | Lista favoritos da sessão |
| `POST` | `/favorites/:appId` | Adiciona aos favoritos |
| `DELETE` | `/favorites/:appId` | Remove dos favoritos |

#### Recommendations & Utilitários

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/recommendations/:category` | Recomendações por categoria |
| `GET` | `/health` | Health check |
| `GET` | `/stats` | Estatísticas da API |

---

## 🗂️ Categorias Disponíveis

| Slug | Nome |
|------|------|
| `educacao` | Educação |
| `entretenimento` | Entretenimento |
| `produtividade` | Produtividade |
| `jogos` | Jogos |
| `musica` | Música |
| `financas` | Finanças |
| `saude` | Saúde |
| `redes-sociais` | Redes Sociais |
| `inteligencia-artificial` | Inteligência Artificial |
| `programacao` | Programação |

---

## 🔍 Filtros Disponíveis

Todos os endpoints de listagem suportam os seguintes query params:

| Parâmetro | Tipo | Exemplo | Descrição |
|-----------|------|---------|-----------|
| `page` | `integer` | `?page=2` | Número da página (default: 1) |
| `limit` | `integer` | `?limit=5` | Itens por página (default: 10, máx: 100) |
| `platform` | `string` | `?platform=android` | Filtrar por plataforma |
| `min_rating` | `number` | `?min_rating=4.5` | Nota mínima (0–5) |
| `free` | `boolean` | `?free=true` | Apenas gratuitos |

**Exemplo combinado:**
```
GET /api/v1/apps/category/educacao?platform=android&free=true&min_rating=4.5&page=1&limit=5
```

---

## 📦 Exemplos de Respostas

### ✅ Sucesso — `GET /api/v1/apps/ai-002`

```json
{
  "success": true,
  "message": "App \"Claude\" encontrado com sucesso.",
  "data": {
    "id": "ai-002",
    "nome": "Claude",
    "descricao": "Assistente de IA da Anthropic focado em segurança...",
    "categoria": "Inteligência Artificial",
    "plataforma": ["Web", "iOS", "Android"],
    "link_download": "https://claude.ai/",
    "imagem": "https://...",
    "nota_avaliacao": 4.9,
    "gratuito": true,
    "desenvolvedor": "Anthropic",
    "data_lancamento": "2023-03-14",
    "downloads_estimados": "50M+",
    "tags": ["llm", "anthropic", "segurança", "análise", "código", "IA"]
  },
  "timestamp": "2024-07-15T14:30:00.000Z"
}
```

### ✅ Listagem com Paginação — `GET /api/v1/apps?page=1&limit=3`

```json
{
  "success": true,
  "message": "35 app(s) encontrado(s).",
  "data": [ ... ],
  "meta": {
    "page": 1,
    "limit": 3,
    "total": 35,
    "total_pages": 12,
    "has_next": true,
    "has_prev": false
  },
  "timestamp": "2024-07-15T14:30:00.000Z"
}
```

### ❌ Erro 404 — App não encontrado

```json
{
  "success": false,
  "message": "App com id \"xyz\" não encontrado.",
  "error": "Not Found",
  "status_code": 404,
  "timestamp": "2024-07-15T14:30:00.000Z",
  "path": "/api/v1/apps/xyz"
}
```

### ✅ Recomendações — `GET /api/v1/recommendations/programacao`

```json
{
  "success": true,
  "message": "Recomendações para a categoria \"Programação\".",
  "data": {
    "category": "Programação",
    "recommended": [ ... ],
    "also_popular": [ ... ],
    "total_recommended": 7
  },
  "timestamp": "2024-07-15T14:30:00.000Z"
}
```

---

## 💾 Sistema de Favoritos

Os favoritos são mantidos por sessão em memória. Para usar, envie o header `x-session-id` nas requisições:

```bash
# Adicionar favorito
curl -X POST http://localhost:3000/api/v1/favorites/ai-002 \
  -H "x-session-id: minha-sessao-123"

# Listar favoritos
curl http://localhost:3000/api/v1/favorites \
  -H "x-session-id: minha-sessao-123"

# Remover favorito
curl -X DELETE http://localhost:3000/api/v1/favorites/ai-002 \
  -H "x-session-id: minha-sessao-123"
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| **Node.js** | 20+ | Runtime JavaScript |
| **TypeScript** | 5.5 | Tipagem estática |
| **Express** | 4.19 | Framework HTTP |
| **Cors** | 2.8 | Cross-Origin Resource Sharing |
| **Dotenv** | 16 | Variáveis de ambiente |
| **Swagger JSDoc** | 6.2 | Geração de spec OpenAPI |
| **Swagger UI Express** | 5.0 | UI interativa da documentação |
| **Nodemon** | 3.1 | Hot-reload em desenvolvimento |
| **ts-node** | 10.9 | Execução de TypeScript |

---

## 📖 Documentação Interativa

Acesse o Swagger UI em: `http://localhost:3000/api/docs`

O spec OpenAPI em JSON está disponível em: `http://localhost:3000/api/docs.json`

---

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.

---

<div align="center">
  Feito com ❤️ como projeto de portfólio
</div>
