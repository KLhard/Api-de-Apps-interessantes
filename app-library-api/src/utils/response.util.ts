// ─────────────────────────────────────────────────────────────────
//  src/utils/response.util.ts
//  Utilitários para criação de respostas padronizadas da API
// ─────────────────────────────────────────────────────────────────

import { Response } from "express";
import { ApiResponse, ErrorResponse, PaginationMeta } from "../types";

/**
 * Envia uma resposta de sucesso padronizada.
 */
export function sendSuccess<T>(
  res: Response,
  data: T,
  message: string = "Operação realizada com sucesso",
  statusCode: number = 200,
  meta?: PaginationMeta
): void {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
    ...(meta && { meta })
  };

  res.status(statusCode).json(response);
}

/**
 * Envia uma resposta de erro padronizada.
 */
export function sendError(
  res: Response,
  message: string,
  statusCode: number = 500,
  error: string = "Internal Server Error",
  path?: string
): void {
  const response: ErrorResponse = {
    success: false,
    message,
    error,
    status_code: statusCode,
    timestamp: new Date().toISOString(),
    ...(path && { path })
  };

  res.status(statusCode).json(response);
}

/**
 * Constrói metadados de paginação.
 */
export function buildPaginationMeta(
  total: number,
  page: number,
  limit: number
): PaginationMeta {
  const total_pages = Math.ceil(total / limit);

  return {
    page,
    limit,
    total,
    total_pages,
    has_next: page < total_pages,
    has_prev: page > 1
  };
}

/**
 * Aplica paginação a um array de dados.
 */
export function paginate<T>(items: T[], page: number, limit: number): T[] {
  const start = (page - 1) * limit;
  const end = start + limit;
  return items.slice(start, end);
}
