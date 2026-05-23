// ─────────────────────────────────────────────────────────────────
//  src/routes/category.routes.ts
// ─────────────────────────────────────────────────────────────────

import { Router } from "express";
import * as CategoryController from "../controllers/category.controller";

const router = Router();

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Lista todas as categorias disponíveis
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Categorias retornadas com sucesso
 */
router.get("/", CategoryController.listCategories);

/**
 * @swagger
 * /categories/{slug}:
 *   get:
 *     summary: Retorna informações de uma categoria pelo slug
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Categoria encontrada
 *       404:
 *         description: Categoria não encontrada
 */
router.get("/:slug", CategoryController.getCategoryBySlug);

export default router;
