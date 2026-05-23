// ─────────────────────────────────────────────────────────────────
//  src/routes/app.routes.ts
//  Definição de todas as rotas do recurso /apps
//
//  IMPORTANTE: Rotas com paths literais (ex: /top-rated, /free,
//  /search) DEVEM ser declaradas ANTES das rotas com parâmetros
//  dinâmicos (ex: /:id) para evitar conflitos de matching.
// ─────────────────────────────────────────────────────────────────

import { Router } from "express";
import * as AppController from "../controllers/app.controller";

const router = Router();

/**
 * @swagger
 * /apps:
 *   get:
 *     summary: Lista todos os apps
 *     tags: [Apps]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *       - in: query
 *         name: platform
 *         schema: { type: string }
 *         description: Filtrar por plataforma (Android, iOS, Web, etc.)
 *       - in: query
 *         name: min_rating
 *         schema: { type: number }
 *         description: Nota mínima de 0 a 5
 *       - in: query
 *         name: free
 *         schema: { type: boolean }
 *         description: Filtrar por gratuidade
 *     responses:
 *       200:
 *         description: Lista de apps retornada com sucesso
 */
router.get("/", AppController.listApps);

/**
 * @swagger
 * /apps/search:
 *   get:
 *     summary: Busca apps por nome, descrição ou tags
 *     tags: [Apps]
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema: { type: string }
 *         description: Termo de busca
 *     responses:
 *       200:
 *         description: Resultados da busca
 *       400:
 *         description: Parâmetro q ausente
 */
router.get("/search", AppController.searchApps);

/**
 * @swagger
 * /apps/top-rated:
 *   get:
 *     summary: Lista os apps mais bem avaliados (nota >= 4.5)
 *     tags: [Apps]
 *     responses:
 *       200:
 *         description: Top apps retornados com sucesso
 */
router.get("/top-rated", AppController.getTopRated);

/**
 * @swagger
 * /apps/free:
 *   get:
 *     summary: Lista apenas apps gratuitos
 *     tags: [Apps]
 *     responses:
 *       200:
 *         description: Apps gratuitos retornados com sucesso
 */
router.get("/free", AppController.getFreeApps);

/**
 * @swagger
 * /apps/category/{category}:
 *   get:
 *     summary: Lista apps de uma categoria específica
 *     tags: [Apps]
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema: { type: string }
 *         description: Slug da categoria (ex: educacao, jogos, ia)
 *       - in: query
 *         name: platform
 *         schema: { type: string }
 *       - in: query
 *         name: free
 *         schema: { type: boolean }
 *       - in: query
 *         name: min_rating
 *         schema: { type: number }
 *     responses:
 *       200:
 *         description: Apps da categoria retornados
 *       404:
 *         description: Categoria não encontrada
 */
router.get("/category/:category", AppController.getAppsByCategory);

/**
 * @swagger
 * /apps/{id}:
 *   get:
 *     summary: Retorna detalhes de um app específico
 *     tags: [Apps]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: App encontrado
 *       404:
 *         description: App não encontrado
 */
router.get("/:id", AppController.getAppById);

export default router;
