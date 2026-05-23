// ─────────────────────────────────────────────────────────────────
//  src/data/categories.data.ts
//  Definição das categorias disponíveis com metadados enriquecidos
// ─────────────────────────────────────────────────────────────────

import { Category } from "../types";

export interface CategoryInfo {
  slug: string;
  nome: Category;
  descricao: string;
  emoji: string;
  cor: string;
}

export const categoriesDatabase: CategoryInfo[] = [
  {
    slug: "educacao",
    nome: "Educação",
    descricao: "Apps para aprendizado, cursos online, idiomas e desenvolvimento pessoal.",
    emoji: "📚",
    cor: "#4CAF50"
  },
  {
    slug: "entretenimento",
    nome: "Entretenimento",
    descricao: "Streaming de filmes, séries, vídeos e conteúdo audiovisual.",
    emoji: "🎬",
    cor: "#E91E63"
  },
  {
    slug: "produtividade",
    nome: "Produtividade",
    descricao: "Ferramentas para organização, gestão de tarefas e fluxos de trabalho.",
    emoji: "⚡",
    cor: "#FF9800"
  },
  {
    slug: "jogos",
    nome: "Jogos",
    descricao: "Jogos para todas as plataformas, estilos e faixas etárias.",
    emoji: "🎮",
    cor: "#9C27B0"
  },
  {
    slug: "musica",
    nome: "Música",
    descricao: "Streaming musical, produção, descoberta de artistas e podcasts.",
    emoji: "🎵",
    cor: "#00BCD4"
  },
  {
    slug: "financas",
    nome: "Finanças",
    descricao: "Bancos digitais, investimentos, controle financeiro e criptomoedas.",
    emoji: "💰",
    cor: "#607D8B"
  },
  {
    slug: "saude",
    nome: "Saúde",
    descricao: "Bem-estar, fitness, meditação, nutrição e monitoramento de saúde.",
    emoji: "💪",
    cor: "#F44336"
  },
  {
    slug: "redes-sociais",
    nome: "Redes Sociais",
    descricao: "Plataformas de conexão, comunicação e compartilhamento de conteúdo.",
    emoji: "🌐",
    cor: "#2196F3"
  },
  {
    slug: "inteligencia-artificial",
    nome: "Inteligência Artificial",
    descricao: "Assistentes de IA, geração de conteúdo e ferramentas baseadas em ML.",
    emoji: "🤖",
    cor: "#FF5722"
  },
  {
    slug: "programacao",
    nome: "Programação",
    descricao: "IDEs, ferramentas de dev, controle de versão e design de interfaces.",
    emoji: "💻",
    cor: "#795548"
  }
];

/** Mapeamento de slug → nome da categoria para buscas rápidas */
export const slugToCategoryMap: Record<string, Category> = {
  "educacao": "Educação",
  "entretenimento": "Entretenimento",
  "produtividade": "Produtividade",
  "jogos": "Jogos",
  "musica": "Música",
  "financas": "Finanças",
  "saude": "Saúde",
  "redes-sociais": "Redes Sociais",
  "inteligencia-artificial": "Inteligência Artificial",
  "programacao": "Programação"
};
