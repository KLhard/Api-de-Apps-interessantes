// ─────────────────────────────────────────────────────────────────
//  src/routes/recommendation.routes.ts
// ─────────────────────────────────────────────────────────────────

import { Router } from "express";
import * as AppController from "../controllers/app.controller";

const router = Router();

/**
 * @swagger
 * /recommendations/{category}:
 *   get:
 *     summary: Recomendações personalizadas por categoria
 *     tags: [Recommendations]
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema: { type: string }
 *         description: Slug da categoria
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 5 }
 *     responses:
 *       200:
 *         description: Recomendações retornadas com sucesso
 *       404:
 *         description: Categoria não encontrada
 */
router.get("/:category", AppController.getRecommendations);

export default router;
