import type {
  AppView,
  BreadcrumbItem,
  CategoryId,
  DirectoryCategory,
  FormatEdition,
  MovieItem,
  SortOption,
} from '../types/movie';

export function formatRuntime(minutes: number, episodes?: number, seasons?: number): string {
  if (episodes && seasons) {
    return `${seasons}S · ${episodes} Ep (~${minutes}m)`;
  }
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function getFirstIndexKey(title: string): string {
  const first = title.trim().charAt(0).toUpperCase();
  if (first >= 'A' && first <= 'Z') {
    return first;
  }
  return '0–9';
}

export function countByCategory(movies: MovieItem[], categoryId: CategoryId): number {
  return movies.filter((m) => m.categories.includes(categoryId)).length;
}

export function getAllGenres(movies: MovieItem[]): { genre: string; count: number }[] {
  const map = new Map<string, number>();
  for (const movie of movies) {
    for (const genre of movie.genres) {
      map.set(genre, (map.get(genre) ?? 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([genre, count]) => ({ genre, count }))
    .sort((a, b) => b.count - a.count || a.genre.localeCompare(b.genre));
}

export function getAllYears(movies: MovieItem[]): { year: number; count: number }[] {
  const map = new Map<number, number>();
  for (const movie of movies) {
    map.set(movie.year, (map.get(movie.year) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([year, count]) => ({ year, count }))
    .sort((a, b) => b.year - a.year);
}

export function filterMoviesByView(
  movies: MovieItem[],
  view: AppView,
  watchlistIds: string[]
): MovieItem[] {
  switch (view.kind) {
    case 'category':
      return movies.filter((m) => m.categories.includes(view.categoryId));
    case 'latest':
      return [...movies].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    case 'year':
      return movies.filter((m) => m.year === view.year);
    case 'genre':
      return movies.filter((m) =>
        m.genres.some((g) => g.toLowerCase() === view.genre.toLowerCase())
      );
    case 'search': {
      const q = view.query.trim().toLowerCase();
      if (!q) return movies;
      return movies.filter((m) => {
        const haystack = [
          m.title,
          m.originalTitle ?? '',
          String(m.year),
          m.director,
          m.music,
          m.language,
          m.officialPlatform,
          ...m.genres,
          ...m.cast,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }
    case 'az': {
      const target = view.letter.toUpperCase();
      if (target === 'ALL') return movies;
      return movies.filter((m) => getFirstIndexKey(m.title) === target);
    }
    case 'watchlist': {
      const set = new Set(watchlistIds);
      return movies.filter((m) => set.has(m.id));
    }
    case 'home':
    case 'movie':
    default:
      return movies;
  }
}

export function sortMovies(movies: MovieItem[], sort: SortOption): MovieItem[] {
  const list = [...movies];
  switch (sort) {
    case 'title-asc':
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case 'rating-desc':
      return list.sort((a, b) => b.rating - a.rating || b.year - a.year);
    case 'runtime-desc':
      return list.sort((a, b) => b.runtimeMinutes - a.runtimeMinutes || a.title.localeCompare(b.title));
    case 'newest':
    default:
      return list.sort((a, b) => b.addedAt.localeCompare(a.addedAt) || b.year - a.year);
  }
}

export function paginate<T>(items: T[], page: number, pageSize: number): {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
} {
  const safePageSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const clampedPage = Math.min(Math.max(1, page), totalPages);
  const start = (clampedPage - 1) * safePageSize;
  return {
    items: items.slice(start, start + safePageSize),
    page: clampedPage,
    totalPages,
    totalItems,
  };
}

export function getRelatedMovies(movies: MovieItem[], current: MovieItem, limit = 5): MovieItem[] {
  const currentGenres = new Set(current.genres);
  return movies
    .filter((m) => m.id !== current.id)
    .map((m) => {
      let score = 0;
      if (m.year === current.year) score += 2;
      for (const g of m.genres) {
        if (currentGenres.has(g)) score += 3;
      }
      if (m.categories.some((c) => current.categories.includes(c))) score += 1;
      return { movie: m, score };
    })
    .sort((a, b) => b.score - a.score || b.movie.rating - a.movie.rating)
    .slice(0, limit)
    .map((entry) => entry.movie);
}

export function buildBreadcrumbs(
  view: AppView,
  categories: DirectoryCategory[],
  movies: MovieItem[]
): BreadcrumbItem[] {
  const trail: BreadcrumbItem[] = [{ label: 'Home', view: { kind: 'home' } }];

  switch (view.kind) {
    case 'home':
      return [{ label: 'Home' }];
    case 'latest':
      trail.push({ label: 'Latest Updates' });
      break;
    case 'category': {
      const cat = categories.find((c) => c.id === view.categoryId);
      trail.push({ label: cat ? cat.label : 'Directory' });
      break;
    }
    case 'year':
      trail.push({ label: `Tamil ${view.year} Movies` });
      break;
    case 'genre':
      trail.push({ label: `${view.genre} Movies` });
      break;
    case 'search':
      trail.push({ label: `Search: "${view.query}"` });
      break;
    case 'az':
      trail.push({ label: `A–Z Index (${view.letter})` });
      break;
    case 'watchlist':
      trail.push({ label: 'My Watchlist' });
      break;
    case 'movie': {
      const movie = movies.find((m) => m.slug === view.slug);
      if (movie) {
        const primaryCat = categories.find((c) => c.id === movie.categories[0]);
        if (primaryCat) {
          trail.push({
            label: primaryCat.label,
            view: { kind: 'category', categoryId: primaryCat.id },
          });
        }
        trail.push({ label: `${movie.title} (${movie.year})` });
      } else {
        trail.push({ label: 'Movie Not Found' });
      }
      break;
    }
  }

  return trail;
}

export function buildInfoSheetText(movie: MovieItem, edition?: FormatEdition): string {
  const lines = [
    'moviesda33.gram — INFORMATION & FORMAT GUIDE',
    '======================================',
    `Title: ${movie.title} (${movie.year})`,
    movie.originalTitle ? `Original Title: ${movie.originalTitle}` : null,
    `Language: ${movie.language}`,
    `Genre: ${movie.genres.join(', ')}`,
    `Director: ${movie.director}`,
    `Music: ${movie.music}`,
    `Cast: ${movie.cast.join(', ')}`,
    `Runtime: ${formatRuntime(movie.runtimeMinutes, movie.episodes, movie.seasons)}`,
    `Certification: ${movie.certification}`,
    `Rating: ${movie.rating.toFixed(1)} / 10`,
    `Release Date: ${movie.releaseDate}`,
    `Official Platform: ${movie.officialPlatform}`,
    '',
    'Synopsis:',
    movie.synopsis,
    '',
  ].filter((line): line is string => line !== null);

  if (edition) {
    lines.push(
      'SELECTED FORMAT SPECIFICATION',
      '-----------------------------',
      `Profile: ${edition.label}`,
      `Resolution: ${edition.resolution}`,
      `Video Codec: ${edition.codec}`,
      `Audio: ${edition.audio}`,
      `Bitrate: ${edition.bitrate}`,
      `Typical Size: ${edition.approxSize}`,
      `Subtitles: ${edition.subtitles}`,
      `HDR: ${edition.hdrSupport}`,
      `Notes: ${edition.note}`,
      ''
    );
  }

  lines.push(
    'Note: Informational catalog sheet only. Please watch via licensed streaming services or theaters.'
  );
  return lines.join('\n');
}
