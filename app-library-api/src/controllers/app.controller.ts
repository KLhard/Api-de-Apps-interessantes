// ─────────────────────────────────────────────────────────────────
//  src/controllers/app.controller.ts
//  Controller HTTP para o recurso /apps — orquestra service e response
// ─────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from "express";
import * as AppService from "../services/app.service";
import { sendSuccess, sendError } from "../utils/response.util";
import { extractPaginationParams, extractFilters } from "../utils/pagination.util";

/**
 * GET /apps
 * Lista todos os apps com filtros e paginação opcionais.
 */
export function listApps(req: Request, res: Response, next: NextFunction): void {
  try {
    const pagination = extractPaginationParams(req);
    const filters = extractFilters(req);
    const { items, meta } = AppService.getAllApps(filters, pagination);

    sendSuccess(
      res,
      items,
      items.length > 0 ? `${meta.total} app(s) encontrado(s).` : "Nenhum app encontrado.",
      200,
      meta
    );
  } catch (err) {
    next(err);
  }
}

/**
 * GET /apps/:id
 * Retorna detalhes de um app específico pelo ID.
 */
export function getAppById(req: Request, res: Response, next: NextFunction): void {
  try {
    const { id } = req.params;
    const app = AppService.getAppById(id);

    if (!app) {
      sendError(res, `App com id "${id}" não encontrado.`, 404, "Not Found");
      return;
    }

    sendSuccess(res, app, `App "${app.nome}" encontrado com sucesso.`);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /apps/category/:category
 * Retorna apps de uma categoria com filtros e paginação.
 */
export function getAppsByCategory(req: Request, res: Response, next: NextFunction): void {
  try {
    const { category } = req.params;
    const pagination = extractPaginationParams(req);
    const filters = extractFilters(req);

    const result = AppService.getAppsByCategory(category, filters, pagination);

    if (!result) {
      sendError(res, `Categoria "${category}" não encontrada.`, 404, "Not Found");
      return;
    }

    const { categoryName, items, meta } = result;

    sendSuccess(
      res,
      items,
      items.length > 0
        ? `${meta.total} app(s) encontrado(s) na categoria "${categoryName}".`
        : `Nenhum app encontrado na categoria "${categoryName}".`,
      200,
      meta
    );
  } catch (err) {
    next(err);
  }
}

/**
 * GET /apps/search?q=
 * Busca apps por nome, descrição ou tags.
 */
export function searchApps(req: Request, res: Response, next: NextFunction): void {
  try {
    const query = (req.query["q"] as string)?.trim();

    if (!query) {
      sendError(res, "Parâmetro de busca 'q' é obrigatório.", 400, "Bad Request");
      return;
    }

    const pagination = extractPaginationParams(req);
    const { items, meta } = AppService.searchApps(query, pagination);

    sendSuccess(
      res,
      items,
      items.length > 0
        ? `${meta.total} resultado(s) para "${query}".`
        : `Nenhum resultado para "${query}".`,
      200,
      meta
    );
  } catch (err) {
    next(err);
  }
}

/**
 * GET /apps/top-rated
 * Lista os apps mais bem avaliados (nota >= 4.5).
 */
export function getTopRated(req: Request, res: Response, next: NextFunction): void {
  try {
    const pagination = extractPaginationParams(req);
    const filters = extractFilters(req);
    const { items, meta } = AppService.getTopRatedApps(filters, pagination);

    sendSuccess(res, items, `Top ${meta.total} app(s) mais bem avaliados.`, 200, meta);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /apps/free
 * Lista apenas apps gratuitos.
 */
export function getFreeApps(req: Request, res: Response, next: NextFunction): void {
  try {
    const pagination = extractPaginationParams(req);
    const filters = extractFilters(req);
    const { items, meta } = AppService.getFreeApps(filters, pagination);

    sendSuccess(res, items, `${meta.total} app(s) gratuito(s) encontrado(s).`, 200, meta);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /recommendations/:category
 * Retorna recomendações personalizadas para uma categoria.
 */
export function getRecommendations(req: Request, res: Response, next: NextFunction): void {
  try {
    const { category } = req.params;
    const limit = parseInt(req.query["limit"] as string, 10) || 5;
    const result = AppService.getRecommendations(category, limit);

    if (!result) {
      sendError(res, `Categoria "${category}" não encontrada.`, 404, "Not Found");
      return;
    }

    sendSuccess(res, result, `Recomendações para a categoria "${result.category}".`);
  } catch (err) {
    next(err);
  }
}
