// ─────────────────────────────────────────────────────────────────
//  src/utils/cache.util.ts
//  Cache simples em memória com TTL configurável por entrada
// ─────────────────────────────────────────────────────────────────

import { CacheEntry } from "../types";

const DEFAULT_TTL_MS = 5 * 60 * 1000; // 5 minutos

class MemoryCache {
  private store: Map<string, CacheEntry<unknown>> = new Map();
  private stats = { hits: 0, misses: 0, sets: 0, deletes: 0 };

  /**
   * Armazena um valor no cache com TTL em milissegundos.
   */
  set<T>(key: string, data: T, ttlMs: number = DEFAULT_TTL_MS): void {
    this.store.set(key, {
      data,
      expires_at: Date.now() + ttlMs
    });
    this.stats.sets++;
  }

  /**
   * Recupera um valor do cache. Retorna null se expirado ou inexistente.
   */
  get<T>(key: string): T | null {
    const entry = this.store.get(key) as CacheEntry<T> | undefined;

    if (!entry) {
      this.stats.misses++;
      return null;
    }

    if (Date.now() > entry.expires_at) {
      this.store.delete(key);
      this.stats.misses++;
      return null;
    }

    this.stats.hits++;
    return entry.data;
  }

  /**
   * Remove uma entrada do cache manualmente.
   */
  delete(key: string): boolean {
    const deleted = this.store.delete(key);
    if (deleted) this.stats.deletes++;
    return deleted;
  }

  /**
   * Limpa todo o cache.
   */
  flush(): void {
    this.store.clear();
  }

  /**
   * Remove entradas expiradas (garbage collection manual).
   */
  prune(): number {
    const now = Date.now();
    let removed = 0;

    for (const [key, entry] of this.store.entries()) {
      if (now > entry.expires_at) {
        this.store.delete(key);
        removed++;
      }
    }

    return removed;
  }

  /**
   * Retorna estatísticas do cache.
   */
  getStats() {
    return {
      ...this.stats,
      size: this.store.size,
      hit_rate: this.stats.hits / (this.stats.hits + this.stats.misses) || 0
    };
  }
}

// Singleton compartilhado por toda a aplicação
export const cache = new MemoryCache();

// Garbage collection automático a cada 10 minutos
setInterval(() => {
  const removed = cache.prune();
  if (removed > 0) {
    console.log(`[Cache] Pruned ${removed} expired entries`);
  }
}, 10 * 60 * 1000);
