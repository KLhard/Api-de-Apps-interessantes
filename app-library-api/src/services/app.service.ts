// ─────────────────────────────────────────────────────────────────
//  src/services/app.service.ts
//  Camada de serviço — toda a lógica de negócio da App Library API
// ─────────────────────────────────────────────────────────────────

import { App, AppFilters, Category, PaginationParams } from "../types";
import { appsDatabase } from "../data/apps.data";
import { slugToCategoryMap } from "../data/categories.data";
import { cache } from "../utils/cache.util";
import { buildPaginationMeta, paginate } from "../utils/response.util";

const CACHE_TTL = 5 * 60 * 1000; // 5 minutos

/**
 * Aplica os filtros opcionais sobre um array de apps.
 */
function applyFilters(apps: App[], filters: AppFilters): App[] {
  let result = [...apps];

  // Filtro por plataforma (case-insensitive)
  if (filters.platform) {
    const pf = filters.platform.toLowerCase();
    result = result.filter(app =>
      app.plataforma.some(p => p.toLowerCase() === pf)
    );
  }

  // Filtro por nota mínima
  if (filters.min_rating !== undefined) {
    result = result.filter(app => app.nota_avaliacao >= filters.min_rating!);
  }

  // Filtro por gratuidade
  if (filters.free !== undefined) {
    result = result.filter(app => app.gratuito === filters.free);
  }

  // Busca textual por nome ou tags
  if (filters.q) {
    const query = filters.q.toLowerCase();
    result = result.filter(app =>
      app.nome.toLowerCase().includes(query) ||
      app.descricao.toLowerCase().includes(query) ||
      app.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }

  return result;
}

// ─────────────────────────────────────────────────────────────────
//  Funções de serviço exportadas
// ─────────────────────────────────────────────────────────────────

/**
 * Lista todos os apps com suporte a filtros e paginação.
 */
export function getAllApps(filters: AppFilters, pagination: PaginationParams) {
  const cacheKey = `all_apps:${JSON.stringify(filters)}:${pagination.page}:${pagination.limit}`;
  const cached = cache.get<ReturnType<typeof buildResult>>(cacheKey);
  if (cached) return cached;

  const filtered = applyFilters(appsDatabase, filters);
  const result = buildResult(filtered, pagination);

  cache.set(cacheKey, result, CACHE_TTL);
  return result;
}

/**
 * Retorna um app específico pelo ID.
 */
export function getAppById(id: string): App | null {
  const cacheKey = `app:${id}`;
  const cached = cache.get<App>(cacheKey);
  if (cached) return cached;

  const app = appsDatabase.find(a => a.id === id) ?? null;
  if (app) cache.set(cacheKey, app, CACHE_TTL);

  return app;
}

/**
 * Retorna apps por categoria (aceita slug ou nome completo).
 */
export function getAppsByCategory(
  categoryParam: string,
  filters: AppFilters,
  pagination: PaginationParams
) {
  // Resolve o slug para o nome completo da categoria
  const categoryName: Category | undefined =
    slugToCategoryMap[categoryParam.toLowerCase()] ??
    (Object.values(slugToCategoryMap).find(
      c => c.toLowerCase() === categoryParam.toLowerCase()
    ) as Category | undefined);

  if (!categoryName) return null;

  const cacheKey = `category:${categoryName}:${JSON.stringify(filters)}:${pagination.page}:${pagination.limit}`;
  const cached = cache.get<ReturnType<typeof buildResult>>(cacheKey);
  if (cached) return { categoryName, ...cached };

  const byCategory = appsDatabase.filter(a => a.categoria === categoryName);
  const filtered = applyFilters(byCategory, filters);
  const result = buildResult(filtered, pagination);

  cache.set(cacheKey, result, CACHE_TTL);
  return { categoryName, ...result };
}

/**
 * Busca apps por nome/tags via query string ?q=
 */
export function searchApps(query: string, pagination: PaginationParams) {
  if (!query?.trim()) return buildResult([], pagination);

  const cacheKey = `search:${query.toLowerCase()}:${pagination.page}:${pagination.limit}`;
  const cached = cache.get<ReturnType<typeof buildResult>>(cacheKey);
  if (cached) return cached;

  const results = applyFilters(appsDatabase, { q: query });
  // Ordena por relevância: nome primeiro, depois tags, depois descrição
  results.sort((a, b) => {
    const q = query.toLowerCase();
    const aNameMatch = a.nome.toLowerCase().includes(q) ? 2 : 0;
    const bNameMatch = b.nome.toLowerCase().includes(q) ? 2 : 0;
    const aTagMatch = a.tags.some(t => t.toLowerCase().includes(q)) ? 1 : 0;
    const bTagMatch = b.tags.some(t => t.toLowerCase().includes(q)) ? 1 : 0;
    return (bNameMatch + bTagMatch) - (aNameMatch + aTagMatch);
  });

  const result = buildResult(results, pagination);
  cache.set(cacheKey, result, CACHE_TTL);
  return result;
}

/**
 * Lista os apps mais bem avaliados (nota >= 4.5, ordenados por nota desc).
 */
export function getTopRatedApps(filters: AppFilters, pagination: PaginationParams) {
  const cacheKey = `top_rated:${JSON.stringify(filters)}:${pagination.page}:${pagination.limit}`;
  const cached = cache.get<ReturnType<typeof buildResult>>(cacheKey);
  if (cached) return cached;

  const topRated = applyFilters(appsDatabase, { ...filters })
    .filter(app => app.nota_avaliacao >= 4.5)
    .sort((a, b) => b.nota_avaliacao - a.nota_avaliacao);

  const result = buildResult(topRated, pagination);
  cache.set(cacheKey, result, CACHE_TTL);
  return result;
}

/**
 * Lista apenas apps gratuitos com filtros adicionais.
 */
export function getFreeApps(filters: AppFilters, pagination: PaginationParams) {
  const cacheKey = `free_apps:${JSON.stringify(filters)}:${pagination.page}:${pagination.limit}`;
  const cached = cache.get<ReturnType<typeof buildResult>>(cacheKey);
  if (cached) return cached;

  const freeApps = applyFilters(appsDatabase, { ...filters, free: true });
  const result = buildResult(freeApps, pagination);

  cache.set(cacheKey, result, CACHE_TTL);
  return result;
}

/**
 * Retorna recomendações para uma categoria baseado nas melhores notas
 * e excluindo apps já conhecidos (para variedade).
 */
export function getRecommendations(categoryParam: string, limit: number = 5) {
  const categoryName: Category | undefined =
    slugToCategoryMap[categoryParam.toLowerCase()] ??
    (Object.values(slugToCategoryMap).find(
      c => c.toLowerCase() === categoryParam.toLowerCase()
    ) as Category | undefined);

  if (!categoryName) return null;

  // Apps da categoria ordenados por nota
  const categoryApps = appsDatabase
    .filter(a => a.categoria === categoryName)
    .sort((a, b) => b.nota_avaliacao - a.nota_avaliacao)
    .slice(0, limit);

  // Apps de outras categorias que também são muito bem avaliados (cross-category)
  const crossCategory = appsDatabase
    .filter(a => a.categoria !== categoryName && a.nota_avaliacao >= 4.7)
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.floor(limit / 2));

  return {
    category: categoryName,
    recommended: categoryApps,
    also_popular: crossCategory,
    total_recommended: categoryApps.length + crossCategory.length
  };
}

// ─────────────────────────────────────────────────────────────────
//  Helper interno
// ─────────────────────────────────────────────────────────────────

function buildResult(items: App[], pagination: PaginationParams) {
  const { page, limit } = pagination;
  const paged = paginate(items, page, limit);
  const meta = buildPaginationMeta(items.length, page, limit);
  return { items: paged, meta };
}
