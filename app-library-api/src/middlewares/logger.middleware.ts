// ─────────────────────────────────────────────────────────────────
//  src/middlewares/logger.middleware.ts
//  Middleware de logging de requisições HTTP (sem dependências externas)
// ─────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from "express";

/** Cores ANSI para o terminal */
const colors = {
  reset: "\x1b[0m",
  dim: "\x1b[2m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  blue: "\x1b[34m"
};

function getStatusColor(status: number): string {
  if (status >= 500) return colors.red;
  if (status >= 400) return colors.yellow;
  if (status >= 300) return colors.cyan;
  return colors.green;
}

function getMethodColor(method: string): string {
  const map: Record<string, string> = {
    GET: colors.green,
    POST: colors.blue,
    PUT: colors.yellow,
    PATCH: colors.magenta,
    DELETE: colors.red
  };
  return map[method] ?? colors.reset;
}

/**
 * Logger HTTP customizado sem dependência de morgan.
 * Exibe: método, rota, status, tempo de resposta.
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const startTime = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startTime;
    const status = res.statusCode;
    const statusColor = getStatusColor(status);
    const methodColor = getMethodColor(req.method);

    // Omite logs de health check para não poluir o console
    if (req.path === "/health" && process.env["NODE_ENV"] !== "development") {
      return;
    }

    console.log(
      `${colors.dim}${new Date().toISOString()}${colors.reset} ` +
      `${methodColor}${req.method.padEnd(7)}${colors.reset} ` +
      `${req.originalUrl.padEnd(50)} ` +
      `${statusColor}${status}${colors.reset} ` +
      `${colors.dim}${duration}ms${colors.reset}`
    );
  });

  next();
}
