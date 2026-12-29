import { Bookmark, ChevronLeft, ChevronRight, LayoutGrid, List, SearchX, Star } from 'lucide-react';
import type { AppView, MovieItem, SortOption, ViewLayout } from '../types/movie';
import { formatRuntime, paginate } from '../utils/catalogLogic';
import { PosterFrame } from './PosterFrame';

interface DirectoryListViewProps {
  title: string;
  description?: string;
  movies: MovieItem[];
  sort: SortOption;
  layout: ViewLayout;
  page: number;
  pageSize?: number;
  watchlistIds: string[];
  emptyMessage: string;
  onSortChange: (sort: SortOption) => void;
  onLayoutChange: (layout: ViewLayout) => void;
  onPageChange: (page: number) => void;
  onNavigate: (view: AppView) => void;
  onToggleWatchlist: (id: string) => void;
  onResetToHome: () => void;
}

export function DirectoryListView({
  title,
  description,
  movies,
  sort,
  layout,
  page,
  pageSize = 8,
  watchlistIds,
  emptyMessage,
  onSortChange,
  onLayoutChange,
  onPageChange,
  onNavigate,
  onToggleWatchlist,
  onResetToHome,
}: DirectoryListViewProps) {
  const { items, page: currentPage, totalPages, totalItems } = paginate(movies, page, pageSize);
  const savedSet = new Set(watchlistIds);

  return (
    <section className="bg-white overflow-hidden">
      {/* Header Band */}
      <div className="moviesda-bar text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-base sm:text-lg font-bold leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xs text-slate-200 mt-0.5">{description}</p>
          )}
        </div>
        <span className="font-mono text-xs tabular-nums text-slate-200 shrink-0">
          {totalItems} {totalItems === 1 ? 'result' : 'results'}
        </span>
      </div>

      {/* Controls Toolbar */}
      <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs font-medium text-slate-600 whitespace-nowrap">
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="text-xs sm:text-sm bg-white border border-slate-300 rounded px-2.5 py-1.5 min-h-[36px] text-[#18181B] focus:outline-none focus:border-[#0F3D75]"
          >
            <option value="newest">Newest Added</option>
            <option value="title-asc">Title (A–Z)</option>
            <option value="rating-desc">Highest Rated</option>
            <option value="runtime-desc">Longest Runtime</option>
          </select>
        </div>

        <div className="flex items-center gap-1 p-0.5 bg-slate-200/70 rounded" role="group" aria-label="View layout">
          <button
            type="button"
            onClick={() => onLayoutChange('list')}
            aria-pressed={layout === 'list'}
            className={`px-2.5 py-1.5 min-h-[32px] text-xs font-medium rounded flex items-center gap-1.5 cursor-pointer transition-colors ${
              layout === 'list' ? 'bg-white text-[#0F3D75] shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            <span>List</span>
          </button>
          <button
            type="button"
            onClick={() => onLayoutChange('grid')}
            aria-pressed={layout === 'grid'}
            className={`px-2.5 py-1.5 min-h-[32px] text-xs font-medium rounded flex items-center gap-1.5 cursor-pointer transition-colors ${
              layout === 'grid' ? 'bg-white text-[#0F3D75] shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="px-6 py-14 text-center flex flex-col items-center gap-3">
          <SearchX className="w-10 h-10 text-slate-400" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 max-w-md">{emptyMessage}</p>
          <button
            type="button"
            onClick={onResetToHome}
            className="mt-1 px-4 py-2 text-sm font-semibold bg-[#0F3D75] hover:bg-[#0B2E59] text-white rounded transition-colors cursor-pointer min-h-[40px]"
          >
            Browse All Categories
          </button>
        </div>
      ) : layout === 'list' ? (
        <ul className="divide-y divide-slate-200" aria-label={`${title} movie list`}>
          {items.map((movie) => {
            const isSaved = savedSet.has(movie.id);
            return (
              <li key={movie.id} className="px-4 py-3.5 hover:bg-[#F8FAFC] transition-colors flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'movie', slug: movie.slug })}
                  className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D75]"
                >
                  <PosterFrame movie={movie} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-semibold text-sm sm:text-base text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline">
                        {movie.title} ({movie.year})
                      </span>
                      {movie.isNew && (
                        <span className="text-[11px] font-bold text-[#DC2626]">New</span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
                      <span>{movie.genres.join(', ')}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {formatRuntime(movie.runtimeMinutes, movie.episodes, movie.seasons)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-800 font-medium">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" aria-hidden="true" />
                        {movie.rating.toFixed(1)}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500 truncate">
                      {movie.director} · {movie.qualitySummary}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleWatchlist(movie.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${movie.title} from watchlist`
                        : `Add ${movie.title} to watchlist`
                    }
                    aria-pressed={isSaved}
                    className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded border transition-colors cursor-pointer ${
                      isSaved
                        ? 'border-[#DC2626] text-[#DC2626] bg-red-50'
                        : 'border-slate-200 text-slate-500 hover:border-[#0F3D75] hover:text-[#0F3D75]'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ kind: 'movie', slug: movie.slug })}
                    aria-label={`Open ${movie.title}`}
                    className="hidden sm:flex min-w-[32px] min-h-[40px] items-center justify-center text-slate-400 hover:text-[#0F3D75] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4" aria-label={`${title} movie grid`}>
          {items.map((movie) => {
            const isSaved = savedSet.has(movie.id);
            return (
              <div key={movie.id} className="flex flex-col group">
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'movie', slug: movie.slug })}
                  className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D75] rounded"
                >
                  <PosterFrame movie={movie} size="md" className="group-hover:opacity-95 transition-opacity" />
                  <h3 className="mt-2 font-semibold text-sm text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline leading-snug line-clamp-2">
                    {movie.title} ({movie.year})
                  </h3>
                </button>
                <div className="mt-1 flex items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" aria-hidden="true" />
                    {movie.rating.toFixed(1)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleWatchlist(movie.id)}
                    aria-label={isSaved ? `Remove ${movie.title} from watchlist` : `Save ${movie.title}`}
                    className={`min-h-[32px] px-1.5 flex items-center gap-1 text-[11px] font-medium cursor-pointer ${
                      isSaved ? 'text-[#DC2626]' : 'text-slate-500 hover:text-[#0F3D75]'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="px-4 py-3 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between gap-2"
        >
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="px-3 py-1.5 min-h-[36px] text-xs font-medium bg-white border border-slate-300 rounded text-slate-700 hover:border-[#0F3D75] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => onPageChange(num)}
                aria-current={num === currentPage ? 'page' : undefined}
                className={`min-w-[34px] min-h-[34px] text-xs font-mono font-semibold rounded border transition-colors cursor-pointer ${
                  num === currentPage
                    ? 'bg-[#0F3D75] text-white border-[#0F3D75]'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-[#0F3D75]'
                }`}
              >
                {num}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="px-3 py-1.5 min-h-[36px] text-xs font-medium bg-white border border-slate-300 rounded text-slate-700 hover:border-[#0F3D75] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </nav>
      )}
    </section>
  );
}
