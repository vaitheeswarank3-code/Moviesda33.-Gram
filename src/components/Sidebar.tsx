import { Bookmark, ChevronRight, Star } from 'lucide-react';
import type { AppView, MovieItem } from '../types/movie';
import { getAllGenres } from '../utils/catalogLogic';
import { PosterFrame } from './PosterFrame';

interface SidebarProps {
  movies: MovieItem[];
  watchlistIds: string[];
  excludeMovieId?: string;
  onNavigate: (view: AppView) => void;
}

export function Sidebar({ movies, watchlistIds, excludeMovieId, onNavigate }: SidebarProps) {
  const featured =
    movies.find((m) => m.isFeatured && m.posterUrl && m.id !== excludeMovieId) ??
    movies.find((m) => m.posterUrl && m.id !== excludeMovieId) ??
    movies[0];
  const topRated = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);
  const genres = getAllGenres(movies).slice(0, 10);

  return (
    <aside className="space-y-5" aria-label="Directory sidebar">
      {/* Spotlight Poster */}
      {featured && (
        <section className="bg-white border border-slate-200 rounded overflow-hidden">
          <div className="bg-[#1E293B] text-white px-4 py-2">
            <h2 className="font-display text-sm font-bold">Featured Spotlight</h2>
          </div>
          <div className="p-4">
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'movie', slug: featured.slug })}
              className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D75] rounded"
            >
              <PosterFrame movie={featured} size="md" />
              <div className="mt-3 font-display font-bold text-base text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline">
                {featured.title} ({featured.year})
              </div>
              <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
                <span>{featured.genres.slice(0, 2).join(', ')}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold text-slate-800">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" aria-hidden="true" />
                  {featured.rating.toFixed(1)}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                {featured.synopsis}
              </p>
            </button>
          </div>
        </section>
      )}

      {/* Saved Watchlist Quick Box */}
      <section className="bg-white border border-slate-200 rounded overflow-hidden">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
            <div>
              <div className="text-sm font-bold text-[#18181B]">My Watchlist</div>
              <div className="text-xs text-slate-600 font-mono tabular-nums">
                {watchlistIds.length} saved {watchlistIds.length === 1 ? 'title' : 'titles'}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'watchlist' })}
            className="px-3 py-1.5 min-h-[36px] text-xs font-semibold bg-[#F8FAFC] border border-slate-300 text-[#0F3D75] hover:border-[#0F3D75] rounded cursor-pointer whitespace-nowrap"
          >
            Open
          </button>
        </div>
      </section>

      {/* Top Rated */}
      <section className="bg-white border border-slate-200 rounded overflow-hidden">
        <div className="bg-[#0F3D75] text-white px-4 py-2">
          <h2 className="font-display text-sm font-bold">Top Rated</h2>
        </div>
        <ul className="divide-y divide-slate-200">
          {topRated.map((movie, idx) => (
            <li key={movie.id}>
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'movie', slug: movie.slug })}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
              >
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <span className="text-sm font-medium text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline truncate">
                    {movie.title} ({movie.year})
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-slate-700 font-semibold shrink-0">
                  {movie.rating.toFixed(1)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Browse by Genre */}
      <section className="bg-white border border-slate-200 rounded overflow-hidden">
        <div className="bg-[#1E293B] text-white px-4 py-2">
          <h2 className="font-display text-sm font-bold">Browse by Genre</h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {genres.map(({ genre, count }) => (
            <li key={genre}>
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'genre', genre })}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
              >
                <span className="text-sm text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline">
                  {genre}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-mono tabular-nums text-slate-500">
                  <span>{count}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
