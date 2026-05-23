// ─────────────────────────────────────────────────────────────────
//  src/routes/index.ts
//  Router principal — agrega todas as sub-rotas da API
// ─────────────────────────────────────────────────────────────────

import { Router, Request, Response } from "express";
import appRoutes from "./app.routes";
import categoryRoutes from "./category.routes";
import favoritesRoutes from "./favorites.routes";
import recommendationRoutes from "./recommendation.routes";
import { cache } from "../utils/cache.util";
import { favoritesStore } from "../utils/favorites.store";
import { appsDatabase } from "../data/apps.data";
import { categoriesDatabase } from "../data/categories.data";

const router = Router();

// ── Sub-rotas ────────────────────────────────────────────────────
router.use("/apps", appRoutes);
router.use("/categories", categoryRoutes);
router.use("/favorites", favoritesRoutes);
router.use("/recommendations", recommendationRoutes);

// ── Health Check ─────────────────────────────────────────────────
router.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "App Library API está operacional.",
    data: {
      status: "healthy",
      version: process.env["npm_package_version"] ?? "1.0.0",
      environment: process.env["NODE_ENV"] ?? "development",
      uptime_seconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString()
    }
  });
});

// ── Stats Endpoint ────────────────────────────────────────────────
router.get("/stats", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Estatísticas da API.",
    data: {
      total_apps: appsDatabase.length,
      total_categories: categoriesDatabase.length,
      free_apps: appsDatabase.filter(a => a.gratuito).length,
      paid_apps: appsDatabase.filter(a => !a.gratuito).length,
      avg_rating: (
        appsDatabase.reduce((sum, a) => sum + a.nota_avaliacao, 0) / appsDatabase.length
      ).toFixed(2),
      cache: cache.getStats(),
      favorites: favoritesStore.getStats(),
      platforms: ["Android", "iOS", "Web", "Windows", "macOS", "Linux"],
      timestamp: new Date().toISOString()
    }
  });
});

export default router;
