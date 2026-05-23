// ─────────────────────────────────────────────────────────────────
//  src/services/favorites.service.ts
//  Lógica de negócio para favoritos em memória
// ─────────────────────────────────────────────────────────────────

import { favoritesStore } from "../utils/favorites.store";
import { appsDatabase } from "../data/apps.data";
import { App } from "../types";

/**
 * Lista os apps favoritados por uma sessão, com dados completos.
 */
export function getFavoriteApps(sessionId: string): App[] {
  const ids = favoritesStore.getIds(sessionId);
  return appsDatabase.filter(app => ids.includes(app.id));
}

/**
 * Adiciona um app aos favoritos. Retorna status da operação.
 */
export function addFavorite(sessionId: string, appId: string): {
  success: boolean;
  message: string;
  app?: App;
} {
  const app = appsDatabase.find(a => a.id === appId);

  if (!app) {
    return { success: false, message: "App não encontrado." };
  }

  const added = favoritesStore.add(sessionId, appId);

  if (!added) {
    return { success: false, message: "App já está nos favoritos." };
  }

  return {
    success: true,
    message: `"${app.nome}" adicionado aos favoritos.`,
    app
  };
}

/**
 * Remove um app dos favoritos.
 */
export function removeFavorite(sessionId: string, appId: string): {
  success: boolean;
  message: string;
} {
  const removed = favoritesStore.remove(sessionId, appId);

  if (!removed) {
    return { success: false, message: "App não estava nos favoritos." };
  }

  return { success: true, message: "App removido dos favoritos." };
}
