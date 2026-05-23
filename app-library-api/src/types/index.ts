// ─────────────────────────────────────────────────────────────────
//  src/types/index.ts
//  Definições de tipos e interfaces centrais da App Library API
// ─────────────────────────────────────────────────────────────────

/** Plataformas suportadas pelos aplicativos */
export type Platform = "Android" | "iOS" | "Web" | "Windows" | "macOS" | "Linux";

/** Categorias disponíveis na biblioteca */
export type Category =
  | "Educação"
  | "Entretenimento"
  | "Produtividade"
  | "Jogos"
  | "Música"
  | "Finanças"
  | "Saúde"
  | "Redes Sociais"
  | "Inteligência Artificial"
  | "Programação";

/** Modelo principal de um aplicativo */
export interface App {
  id: string;
  nome: string;
  descricao: string;
  categoria: Category;
  plataforma: Platform[];
  link_download: string;
  imagem: string;
  nota_avaliacao: number; // 0.0 – 5.0
  gratuito: boolean;
  preco?: number; // em BRL, se não for gratuito
  desenvolvedor: string;
  data_lancamento: string; // ISO date string
  downloads_estimados: string; // ex: "1B+", "500M+"
  tags: string[];
}

/** Estrutura de resposta padronizada da API */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
  timestamp: string;
}

/** Metadados de paginação */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

/** Parâmetros de paginação extraídos da query */
export interface PaginationParams {
  page: number;
  limit: number;
}

/** Filtros disponíveis para listagem de apps */
export interface AppFilters {
  platform?: string;
  min_rating?: number;
  free?: boolean;
  q?: string;
}

/** Entrada para favoritos */
export interface FavoriteEntry {
  app_id: string;
  added_at: string;
}

/** Estrutura do store de favoritos em memória */
export interface FavoritesStore {
  [session_id: string]: FavoriteEntry[];
}

/** Entrada de cache genérica */
export interface CacheEntry<T> {
  data: T;
  expires_at: number;
}

/** Resposta de erro estruturada */
export interface ErrorResponse {
  success: false;
  message: string;
  error: string;
  status_code: number;
  timestamp: string;
  path?: string;
}
