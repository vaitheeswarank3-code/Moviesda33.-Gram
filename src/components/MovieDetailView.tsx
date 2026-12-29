import { useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronRight,
  Download,
  FileText,
  Film,
  Share2,
  Star,
} from 'lucide-react';
import type { AppView, FormatEdition, MovieItem } from '../types/movie';
import { buildInfoSheetText, formatRuntime, getRelatedMovies } from '../utils/catalogLogic';
import { PosterFrame } from './PosterFrame';

interface MovieDetailViewProps {
  movie: MovieItem;
  allMovies: MovieItem[];
  isSaved: boolean;
  onToggleWatchlist: (id: string) => void;
  onSelectFormat: (edition: FormatEdition) => void;
  onNavigate: (view: AppView) => void;
}

export function MovieDetailView({
  movie,
  allMovies,
  isSaved,
  onToggleWatchlist,
  onSelectFormat,
  onNavigate,
}: MovieDetailViewProps) {
  const [copied, setCopied] = useState(false);
  const related = getRelatedMovies(allMovies, movie, 5);

  const handleCopyLink = async () => {
    const shareText = `${movie.title} (${movie.year}) — Directed by ${movie.director}. Official platform: ${movie.officialPlatform}.`;
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Clipboard API may be blocked in restricted frames
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadInfoSheet = () => {
    const content = buildInfoSheetText(movie);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${movie.slug}-info.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const metaRows: { label: string; value: string; mono?: boolean }[] = [
    { label: 'Movie Name', value: movie.originalTitle ? `${movie.title} (${movie.originalTitle})` : movie.title },
    { label: 'Release Year', value: String(movie.year), mono: true },
    { label: 'Release Date', value: movie.releaseDate, mono: true },
    { label: 'Language', value: movie.language },
    { label: 'Genre', value: movie.genres.join(', ') },
    { label: 'Director', value: movie.director },
    { label: 'Music', value: movie.music },
    { label: 'Starring', value: movie.cast.join(', ') },
    { label: 'Runtime', value: formatRuntime(movie.runtimeMinutes, movie.episodes, movie.seasons), mono: true },
    { label: 'Certification', value: movie.certification, mono: true },
    { label: 'User Rating', value: `${movie.rating.toFixed(1)} / 10`, mono: true },
    { label: 'Official Platform', value: movie.officialPlatform },
  ];

  return (
    <div className="space-y-0">
      {/* Main Movie Card */}
      <article className="bg-white overflow-hidden">
        <div className="moviesda-bar text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-display text-lg sm:text-xl font-bold leading-tight">
            {movie.title} ({movie.year})
          </h1>
          <span className="inline-flex items-center gap-1 font-mono text-sm font-semibold tabular-nums text-amber-300">
            <Star className="w-4 h-4 fill-amber-300" aria-hidden="true" />
            {movie.rating.toFixed(1)} / 10
          </span>
        </div>

        <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-5">
          {/* Poster + Actions */}
          <div className="flex flex-col items-center sm:items-start gap-3 shrink-0 sm:w-[220px]">
            <PosterFrame movie={movie} size="lg" className="w-[180px] sm:w-full" />

            <div className="w-full flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onToggleWatchlist(movie.id)}
                aria-pressed={isSaved}
                className={`w-full min-h-[42px] px-3 py-2 text-sm font-semibold rounded border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#DC2626] border-[#DC2626] text-white hover:bg-[#B91C1C]'
                    : 'bg-white border-[#0F3D75] text-[#0F3D75] hover:bg-[#0F3D75] hover:text-white'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                <span>{isSaved ? 'Saved in Watchlist' : 'Add to Watchlist'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadInfoSheet}
                  className="min-h-[38px] px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-[#F8FAFC] text-slate-800 hover:border-[#0F3D75] hover:text-[#0F3D75] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Info (.txt)</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="min-h-[38px] px-2.5 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-[#F8FAFC] text-slate-800 hover:border-[#0F3D75] hover:text-[#0F3D75] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Info Table */}
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-sm font-bold text-[#0F3D75] pb-2 border-b border-slate-200 mb-1">
              Movie Information
            </h2>
            <dl className="divide-y divide-slate-100 text-sm">
              {metaRows.map((row) => (
                <div key={row.label} className="py-2 grid grid-cols-[120px_1fr] sm:grid-cols-[140px_1fr] gap-2">
                  <dt className="text-slate-500 font-medium">{row.label}</dt>
                  <dd className={`text-[#18181B] font-medium ${row.mono ? 'font-mono tabular-nums text-[13px]' : ''}`}>
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 pt-3 border-t border-slate-200">
              <h2 className="font-display text-sm font-bold text-[#0F3D75] mb-1.5">
                Synopsis
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed max-w-[65ch]">
                {movie.synopsis}
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Editions & Format Guide Directory */}
      <section className="bg-white overflow-hidden">
        <div className="moviesda-bar text-white px-4 py-2.5 flex items-center justify-between gap-2">
          <h2 className="font-display text-sm sm:text-base font-bold flex items-center gap-2">
            <Film className="w-4 h-4 text-amber-300" aria-hidden="true" />
            <span>Format Guide &amp; Official Streaming Specs</span>
          </h2>
          <span className="text-xs text-slate-300 font-mono tabular-nums">
            {movie.editions.length} profiles
          </span>
        </div>

        <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-slate-200 text-xs text-slate-600">
          Select a profile below to inspect video codecs, audio channels, subtitle tracks, bandwidth guidance, and save an offline spec sheet. No pirated video files are hosted.
        </div>

        <ul className="divide-y divide-slate-200">
          {movie.editions.map((edition) => (
            <li key={edition.id}>
              <button
                type="button"
                onClick={() => onSelectFormat(edition)}
                className="w-full px-4 py-3.5 min-h-[54px] flex items-center justify-between gap-3 text-left hover:bg-[#F1F5F9] transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0F3D75]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-5 h-5 text-[#0F3D75] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline">
                      {movie.title} ({movie.year}) — {edition.label}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5 font-mono tabular-nums">
                      {edition.resolution} · {edition.codec} · {edition.approxSize}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline text-xs font-semibold text-[#0F3D75] group-hover:text-[#DC2626]">
                    View specs
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#DC2626]" aria-hidden="true" />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Related Movies */}
      <section className="bg-white overflow-hidden">
        <div className="moviesda-bar text-white px-4 py-2">
          <h2 className="font-display text-sm sm:text-base font-bold">
            Related Movies
          </h2>
        </div>
        <ul className="divide-y divide-slate-200">
          {related.map((rel) => (
            <li key={rel.id}>
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'movie', slug: rel.slug })}
                className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer group"
              >
                <PosterFrame movie={rel} size="xs" />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-[#0F3D75] group-hover:text-[#DC2626] group-hover:underline truncate">
                    {rel.title} ({rel.year})
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5 truncate">
                    {rel.genres.join(', ')} · {rel.rating.toFixed(1)} / 10
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#DC2626] shrink-0" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
