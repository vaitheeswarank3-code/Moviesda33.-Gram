import { ChevronRight, Star } from 'lucide-react';
import type { AppView, MovieItem } from '../types/movie';
import { ALPHABET_KEYS } from '../data/catalog';
import { formatRuntime, getFirstIndexKey } from '../utils/catalogLogic';
import { PosterFrame } from './PosterFrame';

interface AlphabetIndexViewProps {
  movies: MovieItem[];
  activeLetter: string;
  onSelectLetter: (letter: string) => void;
  onNavigate: (view: AppView) => void;
}

export function AlphabetIndexView({
  movies,
  activeLetter,
  onSelectLetter,
  onNavigate,
}: AlphabetIndexViewProps) {
  const counts = new Map<string, number>();
  for (const movie of movies) {
    const key = getFirstIndexKey(movie.title);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const filtered = (
    activeLetter === 'ALL'
      ? movies
      : movies.filter((m) => getFirstIndexKey(m.title) === activeLetter)
  )
    .slice()
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <section className="bg-white overflow-hidden">
      <div className="moviesda-bar text-white px-4 py-2.5 flex items-center justify-between gap-3">
        <h1 className="font-display text-base sm:text-lg font-bold">
          Movies A–Z Index
        </h1>
        <span className="font-mono text-xs tabular-nums text-slate-200">
          Showing {filtered.length} {filtered.length === 1 ? 'title' : 'titles'}
        </span>
      </div>

      <div className="p-4 bg-[#F8FAFC] border-b border-slate-200">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter movies by first letter">
          <button
            type="button"
            onClick={() => onSelectLetter('ALL')}
            aria-pressed={activeLetter === 'ALL'}
            className={`px-3 min-h-[36px] text-xs font-mono font-semibold rounded border transition-colors cursor-pointer ${
              activeLetter === 'ALL'
                ? 'bg-[#DC2626] text-white border-[#DC2626]'
                : 'bg-white text-[#0F3D75] border-slate-300 hover:border-[#0F3D75]'
            }`}
          >
            All ({movies.length})
          </button>
          {ALPHABET_KEYS.map((key) => {
            const count = counts.get(key) ?? 0;
            const isActive = activeLetter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectLetter(key)}
                aria-pressed={isActive}
                aria-label={`Letter ${key} (${count} titles)`}
                className={`min-w-[38px] min-h-[36px] px-2 text-xs font-mono font-semibold rounded border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#DC2626] text-white border-[#DC2626]'
                    : count > 0
                    ? 'bg-white text-[#0F3D75] border-slate-300 hover:border-[#0F3D75]'
                    : 'bg-slate-100 text-slate-400 border-slate-200 hover:text-slate-600'
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="px-6 py-12 text-center space-y-3">
          <p className="text-sm text-slate-600">
            No indexed titles start with <strong className="text-[#18181B]">{activeLetter}</strong>.
          </p>
          <button
            type="button"
            onClick={() => onSelectLetter('ALL')}
            className="px-4 py-2 text-xs sm:text-sm font-semibold bg-[#0F3D75] hover:bg-[#0B2E59] text-white rounded cursor-pointer"
          >
            Show All Titles
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200">
          {filtered.map((movie) => (
            <li key={movie.id}>
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'movie', slug: movie.slug })}
                className="w-full px-4 py-3 flex items-center gap-3.5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
              >
                <PosterFrame movie={movie} size="xs" />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm sm:text-[15px] text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline">
                    {movie.title} ({movie.year})
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600 flex flex-wrap items-center gap-x-2">
                    <span>{movie.genres.join(', ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {formatRuntime(movie.runtimeMinutes, movie.episodes, movie.seasons)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" aria-hidden="true" />
                      {movie.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#DC2626] shrink-0" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
