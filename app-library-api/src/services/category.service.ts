// ─────────────────────────────────────────────────────────────────
//  src/services/category.service.ts
//  Lógica de negócio para o recurso de categorias
// ─────────────────────────────────────────────────────────────────

import { categoriesDatabase, CategoryInfo } from "../data/categories.data";
import { appsDatabase } from "../data/apps.data";

/**
 * Retorna todas as categorias com contagem de apps em cada uma.
 */
export function getAllCategories() {
  return categoriesDatabase.map(cat => ({
    ...cat,
    total_apps: appsDatabase.filter(a => a.categoria === cat.nome).length
  }));
}

/**
 * Retorna informações de uma categoria específica pelo slug.
 */
export function getCategoryBySlug(slug: string): CategoryInfo | null {
  return categoriesDatabase.find(c => c.slug === slug) ?? null;
}
