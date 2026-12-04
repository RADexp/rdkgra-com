export type Locale = 'pl' | 'en';

// Format w Notion → typ wpisu w aplikacji.
// 'blog post' → article, 'podstrona' → page, 'HP' → home (hero strony głównej),
// 'project' → project (build log projektu, listowany na /projects, ukryty z bloga).
export type EntryType = 'article' | 'page' | 'home' | 'project';

export interface ContentBlock {
  type: 'h1' | 'h2' | 'h3' | 'p' | 'ul' | 'ol' | 'quote' | 'code' | 'youtube' | 'image' | 'divider' | 'columns';
  html?: string;
  items?: string[];
  youtubeId?: string;
  code?: string; // surowy tekst bloku code (bez HTML)
  lang?: string; // język bloku code (np. 'javascript')
  src?: string; // lokalna ścieżka obrazka pobranego przy buildzie (patrz notion-blocks.ts)
  alt?: string; // podpis obrazka z Notion (caption)
  columns?: ContentBlock[][]; // treść kolejnych kolumn (column_list z Notion)
}

export interface Entry {
  id: string; // Notion page id
  type: EntryType;
  locale: Locale;
  slug: string; // per-język, generowany z tytułu
  title: string;
  excerpt?: string; // auto: pierwszy akapit treści (lead na kafelku listy)
  cover?: string; // zewnętrzny URL z "URL okładki" (hero / okładka artykułu)
  publishedAt?: string; // ISO date z "Data publikacji"
  categories: string[]; // "Kategoria" (multi_select) — do modelu, wygląd później
  tags: string[]; // "Tagi" (multi_select) — dla projektów: stack technologiczny
  projectStage?: string; // "Etap projektu" (select) — tylko dla type === 'project'
  content: ContentBlock[]; // treść strony Notion (blocks) → HTML
  // Wersja w drugim języku (z relacji "Tłumaczenie"), o ile istnieje i jest
  // opublikowana. Steruje przełącznikiem języka i hreflang.
  translation?: { locale: Locale; slug: string; type: EntryType };
}
