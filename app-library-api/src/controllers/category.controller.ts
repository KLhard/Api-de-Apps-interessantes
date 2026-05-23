// ─────────────────────────────────────────────────────────────────
//  src/controllers/category.controller.ts
//  Controller HTTP para o recurso /categories
// ─────────────────────────────────────────────────────────────────

import { Request, Response, NextFunction } from "express";
import * as CategoryService from "../services/category.service";
import { sendSuccess, sendError } from "../utils/response.util";

/**
 * GET /categories
 * Lista todas as categorias disponíveis com contagem de apps.
 */
export function listCategories(req: Request, res: Response, next: NextFunction): void {
  try {
    const categories = CategoryService.getAllCategories();
    sendSuccess(res, categories, `${categories.length} categorias disponíveis.`);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /categories/:slug
 * Retorna informações de uma categoria pelo slug.
 */
export function getCategoryBySlug(req: Request, res: Response, next: NextFunction): void {
  try {
    const { slug } = req.params;
    const category = CategoryService.getCategoryBySlug(slug);

    if (!category) {
      sendError(res, `Categoria com slug "${slug}" não encontrada.`, 404, "Not Found");
      return;
    }

    sendSuccess(res, category, `Categoria "${category.nome}" encontrada.`);
  } catch (err) {
    next(err);
  }
}
