// ─────────────────────────────────────────────────────────────────
//  src/middlewares/error.middleware.ts
//  Middleware global de tratamento de erros da Express
// ─────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from "express";

/** Classe base para erros operacionais da API */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/** Erro 404 — recurso não encontrado */
export class NotFoundError extends AppError {
  constructor(resource: string = "Recurso") {
    super(`${resource} não encontrado.`, 404);
  }
}

/** Erro 400 — requisição inválida */
export class BadRequestError extends AppError {
  constructor(message: string) {
    super(message, 400);
  }
}

/**
 * Handler para rotas não mapeadas (404).
 */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    message: `Rota "${req.method} ${req.originalUrl}" não encontrada.`,
    error: "Not Found",
    status_code: 404,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
    hint: "Consulte /api/v1/health para verificar as rotas disponíveis ou acesse /api/docs para a documentação."
  });
}

/**
 * Handler global de erros — captura todos os erros propagados via next(err).
 * Deve ser o ÚLTIMO middleware registrado no Express.
 */
export function globalErrorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Log detalhado em desenvolvimento
  if (process.env["NODE_ENV"] === "development") {
    console.error("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.error("[ERROR]", new Date().toISOString());
    console.error(`  Route: ${req.method} ${req.originalUrl}`);
    console.error(`  Message: ${err.message}`);
    console.error(`  Stack: ${err.stack}`);
    console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  }

  // Erro operacional conhecido
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      error: err.name,
      status_code: err.statusCode,
      timestamp: new Date().toISOString(),
      path: req.originalUrl
    });
    return;
  }

  // Erro inesperado (programático)
  res.status(500).json({
    success: false,
    message: "Erro interno do servidor. Tente novamente mais tarde.",
    error: "Internal Server Error",
    status_code: 500,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
    ...(process.env["NODE_ENV"] === "development" && { debug: err.message })
  });
}
