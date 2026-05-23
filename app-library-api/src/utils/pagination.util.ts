// ─────────────────────────────────────────────────────────────────
//  src/utils/pagination.util.ts
//  Extração e validação de parâmetros de paginação da query string
// ─────────────────────────────────────────────────────────────────

import { Request } from "express";
import { PaginationParams } from "../types";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

/**
 * Extrai e valida page e limit da query string.
 * Retorna valores seguros com limites aplicados.
 */
export function extractPaginationParams(req: Request): PaginationParams {
  const rawPage = parseInt(req.query["page"] as string, 10);
  const rawLimit = parseInt(req.query["limit"] as string, 10);

  const page = isNaN(rawPage) || rawPage < 1 ? DEFAULT_PAGE : rawPage;
  const limit = isNaN(rawLimit) || rawLimit < 1
    ? DEFAULT_LIMIT
    : Math.min(rawLimit, MAX_LIMIT);

  return { page, limit };
}

/**
 * Extrai filtros opcionais da query string com validação de tipos.
 */
export function extractFilters(req: Request) {
  const platform = (req.query["platform"] as string)?.trim() ?? undefined;
  const rawRating = parseFloat(req.query["min_rating"] as string);
  const min_rating = isNaN(rawRating) ? undefined : Math.min(Math.max(rawRating, 0), 5);
  const rawFree = req.query["free"] as string;
  const free = rawFree === "true" ? true : rawFree === "false" ? false : undefined;
  const q = (req.query["q"] as string)?.trim() ?? undefined;

  return { platform, min_rating, free, q };
}
