// ─────────────────────────────────────────────────────────────────
//  src/config/swagger.config.ts
//  Configuração do Swagger / OpenAPI 3.0 para documentação da API
// ─────────────────────────────────────────────────────────────────

import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "App Library API",
      version: "1.0.0",
      description: `
## 📱 App Library API

API REST moderna para explorar uma biblioteca curada de aplicativos.

### Funcionalidades
- 📚 Listagem e busca de apps por categoria
- ⭐ Filtro por avaliação, plataforma e gratuidade
- 💾 Sistema de favoritos por sessão
- 🤖 Recomendações personalizadas
- ⚡ Cache em memória para performance
- 📄 Paginação em todas as listagens

### Autenticação
Esta API é pública e não requer autenticação.
Para favoritos, envie o header \`x-session-id\` para identificar sua sessão.

### Formato de Resposta
Todas as respostas seguem o padrão:
\`\`\`json
{
  "success": true,
  "message": "Mensagem descritiva",
  "data": { ... },
  "meta": { "page": 1, "limit": 10, "total": 35 },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
\`\`\`
      `,
      contact: {
        name: "App Library API",
        url: "https://github.com/seu-usuario/app-library-api"
      },
      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT"
      }
    },
    servers: [
      {
        url: "http://localhost:3000/api/v1",
        description: "Servidor de Desenvolvimento"
      }
    ],
    tags: [
      { name: "Apps", description: "Operações sobre aplicativos" },
      { name: "Categories", description: "Gerenciamento de categorias" },
      { name: "Favorites", description: "Sistema de favoritos por sessão" },
      { name: "Recommendations", description: "Recomendações personalizadas" }
    ],
    components: {
      schemas: {
        App: {
          type: "object",
          properties: {
            id: { type: "string", example: "ai-002" },
            nome: { type: "string", example: "Claude" },
            descricao: { type: "string" },
            categoria: { type: "string", example: "Inteligência Artificial" },
            plataforma: {
              type: "array",
              items: { type: "string" },
              example: ["Web", "iOS", "Android"]
            },
            link_download: { type: "string", format: "uri" },
            imagem: { type: "string", format: "uri" },
            nota_avaliacao: { type: "number", minimum: 0, maximum: 5, example: 4.9 },
            gratuito: { type: "boolean", example: true },
            preco: { type: "number", example: null },
            desenvolvedor: { type: "string", example: "Anthropic" },
            data_lancamento: { type: "string", format: "date" },
            downloads_estimados: { type: "string", example: "50M+" },
            tags: { type: "array", items: { type: "string" } }
          }
        },
        ApiResponse: {
          type: "object",
          properties: {
            success: { type: "boolean" },
            message: { type: "string" },
            data: {},
            meta: {
              type: "object",
              properties: {
                page: { type: "integer" },
                limit: { type: "integer" },
                total: { type: "integer" },
                total_pages: { type: "integer" },
                has_next: { type: "boolean" },
                has_prev: { type: "boolean" }
              }
            },
            timestamp: { type: "string", format: "date-time" }
          }
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string" },
            error: { type: "string" },
            status_code: { type: "integer" },
            timestamp: { type: "string" }
          }
        }
      },
      parameters: {
        PageParam: {
          in: "query",
          name: "page",
          schema: { type: "integer", default: 1, minimum: 1 },
          description: "Número da página"
        },
        LimitParam: {
          in: "query",
          name: "limit",
          schema: { type: "integer", default: 10, minimum: 1, maximum: 100 },
          description: "Itens por página (máx. 100)"
        }
      }
    }
  },
  apis: ["./src/routes/*.ts"]
};

export const swaggerSpec = swaggerJsdoc(options);
