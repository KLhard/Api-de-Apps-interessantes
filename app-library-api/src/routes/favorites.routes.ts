// ─────────────────────────────────────────────────────────────────
//  src/routes/favorites.routes.ts
// ─────────────────────────────────────────────────────────────────

import { Router } from "express";
import * as FavoritesController from "../controllers/favorites.controller";

const router = Router();

/**
 * @swagger
 * /favorites:
 *   get:
 *     summary: Lista apps favoritados da sessão atual
 *     tags: [Favorites]
 *     parameters:
 *       - in: header
 *         name: x-session-id
 *         schema: { type: string }
 *         description: ID da sessão do usuário (opcional, default-session se omitido)
 *     responses:
 *       200:
 *         description: Favoritos retornados com sucesso
 */
router.get("/", FavoritesController.listFavorites);

/**
 * @swagger
 * /favorites/{appId}:
 *   post:
 *     summary: Adiciona um app aos favoritos
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: appId
 *         required: true
 *         schema: { type: string }
 *       - in: header
 *         name: x-session-id
 *         schema: { type: string }
 *     responses:
 *       201:
 *         description: App adicionado aos favoritos
 *       409:
 *         description: App já está nos favoritos
 */
router.post("/:appId", FavoritesController.addFavorite);

/**
 * @swagger
 * /favorites/{appId}:
 *   delete:
 *     summary: Remove um app dos favoritos
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: appId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: App removido dos favoritos
 *       404:
 *         description: App não estava nos favoritos
 */
router.delete("/:appId", FavoritesController.removeFavorite);

export default router;
