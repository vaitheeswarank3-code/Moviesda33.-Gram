export type CategoryId =
  | 'tamil-2026'
  | 'tamil-2025'
  | 'tamil-2024'
  | 'tamil-2023'
  | 'tamil-dubbed'
  | 'tamil-hd'
  | 'web-series'
  | 'tamil-classics';

export type SortOption = 'newest' | 'title-asc' | 'rating-desc' | 'runtime-desc';

export type ViewLayout = 'list' | 'grid';

export interface FormatEdition {
  id: string;
  label: string;
  resolution: string;
  codec: string;
  audio: string;
  bitrate: string;
  approxSize: string;
  subtitles: string;
  aspectRatio: string;
  hdrSupport: string;
  note: string;
}

export interface MovieItem {
  id: string;
  slug: string;
  title: string;
  originalTitle?: string;
  year: number;
  releaseDate: string; // ISO YYYY-MM-DD
  addedAt: string; // ISO YYYY-MM-DD
  isNew?: boolean;
  isFeatured?: boolean;
  categories: CategoryId[];
  language: string;
  genres: string[];
  director: string;
  music: string;
  cast: string[];
  runtimeMinutes: number;
  certification: string;
  rating: number; // 0-10
  synopsis: string;
  officialPlatform: string;
  qualitySummary: string;
  posterUrl?: string;
  posterPalette: {
    from: string;
    via: string;
    to: string;
    accent: string;
  };
  episodes?: number;
  seasons?: number;
  editions: FormatEdition[];
}

export interface DirectoryCategory {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  isHighlighted?: boolean;
}

export type AppView =
  | { kind: 'home' }
  | { kind: 'category'; categoryId: CategoryId }
  | { kind: 'latest' }
  | { kind: 'year'; year: number }
  | { kind: 'genre'; genre: string }
  | { kind: 'search'; query: string }
  | { kind: 'az'; letter: string }
  | { kind: 'watchlist' }
  | { kind: 'movie'; slug: string };

export interface BreadcrumbItem {
  label: string;
  view?: AppView;
}
