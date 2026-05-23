// ─────────────────────────────────────────────────────────────────
//  src/app.ts
//  Ponto de entrada da App Library API
//  Configura o Express, middlewares, rotas e inicia o servidor
// ─────────────────────────────────────────────────────────────────

import "dotenv/config";
import express, { Application } from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.config";
import apiRouter from "./routes/index";
import { globalErrorHandler, notFoundHandler } from "./middlewares/error.middleware";
import { requestLogger } from "./middlewares/logger.middleware";

// ── Configuração ─────────────────────────────────────────────────
const app: Application = express();
const PORT = parseInt(process.env["PORT"] ?? "3000", 10);
const API_PREFIX = process.env["API_PREFIX"] ?? "/api/v1";

// ── Middlewares Globais ──────────────────────────────────────────

// CORS — permite requisições de qualquer origem (customizável)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-session-id"],
  exposedHeaders: ["X-Total-Count"]
}));

// Parse de JSON no body das requisições
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Logger customizado de requisições HTTP
app.use(requestLogger);

// ── Documentação Swagger ─────────────────────────────────────────
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCssUrl: "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui.min.css",
    customSiteTitle: "App Library API — Docs",
    swaggerOptions: {
      persistAuthorization: true,
      tryItOutEnabled: true,
      filter: true
    }
  })
);

// Endpoint para baixar o spec JSON do Swagger
app.get("/api/docs.json", (_req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// ── Rota raiz — redirect para docs ──────────────────────────────
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Bem-vindo à App Library API! 📱",
    data: {
      api_version: "v1",
      documentation: "/api/docs",
      health_check: `${API_PREFIX}/health`,
      stats: `${API_PREFIX}/stats`,
      endpoints: {
        apps: `${API_PREFIX}/apps`,
        categories: `${API_PREFIX}/categories`,
        favorites: `${API_PREFIX}/favorites`,
        recommendations: `${API_PREFIX}/recommendations/:category`,
        search: `${API_PREFIX}/apps/search?q=`,
        top_rated: `${API_PREFIX}/apps/top-rated`,
        free_apps: `${API_PREFIX}/apps/free`
      }
    }
  });
});

// ── Rotas da API ─────────────────────────────────────────────────
app.use(API_PREFIX, apiRouter);

// ── Handler de Rotas Não Encontradas (404) ───────────────────────
app.use(notFoundHandler);

// ── Handler Global de Erros ──────────────────────────────────────
app.use(globalErrorHandler);

// ── Inicialização do Servidor ────────────────────────────────────
const server = app.listen(PORT, () => {
  const env = process.env["NODE_ENV"] ?? "development";

  console.log("\n╔════════════════════════════════════════════╗");
  console.log("║        📱  App Library API  v1.0.0         ║");
  console.log("╠════════════════════════════════════════════╣");
  console.log(`║  🌍  Ambiente:   ${env.padEnd(25)}║`);
  console.log(`║  🚀  Servidor:   http://localhost:${PORT}      ║`);
  console.log(`║  📖  Swagger:    http://localhost:${PORT}/api/docs  ║`);
  console.log(`║  🔗  API:        http://localhost:${PORT}${API_PREFIX}  ║`);
  console.log("╚════════════════════════════════════════════╝\n");
});

// ── Graceful Shutdown ────────────────────────────────────────────
const shutdown = (signal: string) => {
  console.log(`\n[Server] Recebido ${signal}. Encerrando servidor...`);
  server.close(() => {
    console.log("[Server] Servidor encerrado com sucesso.");
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

// Captura erros não tratados para evitar crash silencioso
process.on("unhandledRejection", (reason) => {
  console.error("[UnhandledRejection]", reason);
});

process.on("uncaughtException", (err) => {
  console.error("[UncaughtException]", err);
  process.exit(1);
});

export default app;
