// ─────────────────────────────────────────────────────────────────
//  src/controllers/favorites.controller.ts
//  Controller HTTP para o sistema de favoritos /favorites
// ─────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from "express";
import * as FavoritesService from "../services/favorites.service";
import { sendSuccess, sendError } from "../utils/response.util";

/** Obtém o session ID do header ou usa um padrão para testes */
function getSessionId(req: Request): string {
  return (req.headers["x-session-id"] as string) ?? "default-session";
}

/**
 * GET /favorites
 * Lista todos os apps favoritados da sessão atual.
 */
export function listFavorites(req: Request, res: Response, next: NextFunction): void {
  try {
    const sessionId = getSessionId(req);
    const apps = FavoritesService.getFavoriteApps(sessionId);

    sendSuccess(
      res,
      apps,
      apps.length > 0 ? `${apps.length} app(s) nos favoritos.` : "Nenhum favorito ainda."
    );
  } catch (err) {
    next(err);
  }
}

/**
 * POST /favorites/:appId
 * Adiciona um app aos favoritos da sessão.
 */
export function addFavorite(req: Request, res: Response, next: NextFunction): void {
  try {
    const sessionId = getSessionId(req);
    const { appId } = req.params;
    const result = FavoritesService.addFavorite(sessionId, appId);

    if (!result.success) {
      sendError(res, result.message, 409, "Conflict");
      return;
    }

    sendSuccess(res, result.app, result.message, 201);
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /favorites/:appId
 * Remove um app dos favoritos da sessão.
 */
export function removeFavorite(req: Request, res: Response, next: NextFunction): void {
  try {
    const sessionId = getSessionId(req);
    const { appId } = req.params;
    const result = FavoritesService.removeFavorite(sessionId, appId);

    if (!result.success) {
      sendError(res, result.message, 404, "Not Found");
      return;
    }

    sendSuccess(res, null, result.message);
  } catch (err) {
    next(err);
  }
}
