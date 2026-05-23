// ─────────────────────────────────────────────────────────────────
//  src/utils/favorites.store.ts
//  Sistema de favoritos em memória (por session token simples)
// ─────────────────────────────────────────────────────────────────

import { FavoriteEntry, FavoritesStore } from "../types";

class FavoritesManager {
  private store: FavoritesStore = {};

  /**
   * Retorna os favoritos de uma sessão.
   */
  getAll(sessionId: string): FavoriteEntry[] {
    return this.store[sessionId] ?? [];
  }

  /**
   * Adiciona um app aos favoritos da sessão.
   * Retorna false se já estava nos favoritos.
   */
  add(sessionId: string, appId: string): boolean {
    if (!this.store[sessionId]) {
      this.store[sessionId] = [];
    }

    const alreadyFav = this.store[sessionId].some(f => f.app_id === appId);
    if (alreadyFav) return false;

    this.store[sessionId].push({
      app_id: appId,
      added_at: new Date().toISOString()
    });

    return true;
  }

  /**
   * Remove um app dos favoritos da sessão.
   * Retorna false se não estava nos favoritos.
   */
  remove(sessionId: string, appId: string): boolean {
    if (!this.store[sessionId]) return false;

    const before = this.store[sessionId].length;
    this.store[sessionId] = this.store[sessionId].filter(f => f.app_id !== appId);
    const after = this.store[sessionId].length;

    return before !== after;
  }

  /**
   * Verifica se um app está nos favoritos de uma sessão.
   */
  isFavorite(sessionId: string, appId: string): boolean {
    return (this.store[sessionId] ?? []).some(f => f.app_id === appId);
  }

  /**
   * Retorna os IDs dos apps favoritados por uma sessão.
   */
  getIds(sessionId: string): string[] {
    return (this.store[sessionId] ?? []).map(f => f.app_id);
  }

  /**
   * Limpa todos os favoritos de uma sessão.
   */
  clear(sessionId: string): void {
    delete this.store[sessionId];
  }

  /**
   * Retorna estatísticas do store.
   */
  getStats() {
    const sessions = Object.keys(this.store).length;
    const total = Object.values(this.store).reduce((acc, arr) => acc + arr.length, 0);
    return { sessions, total_favorites: total };
  }
}

// Singleton compartilhado por toda a aplicação
export const favoritesStore = new FavoritesManager();
