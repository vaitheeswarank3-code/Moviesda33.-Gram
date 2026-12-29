import { useState } from 'react';
import { Film } from 'lucide-react';
import type { MovieItem } from '../types/movie';

interface PosterFrameProps {
  movie: MovieItem;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function PosterFrame({ movie, size = 'sm', className = '' }: PosterFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const showImage = Boolean(movie.posterUrl && !imgFailed);

  const sizeClass = {
    xs: 'w-11 h-14 text-[10px]',
    sm: 'w-16 h-22 text-[11px]',
    md: 'w-full aspect-[3/4] text-sm',
    lg: 'w-full max-w-[260px] aspect-[3/4] text-base',
  }[size];

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden rounded border border-slate-200 bg-slate-900 shrink-0 ${sizeClass} ${className}`}
      >
        <img
          src={movie.posterUrl}
          alt={`${movie.title} (${movie.year}) poster artwork`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded border border-slate-300/80 shrink-0 flex flex-col justify-between p-2.5 text-white select-none ${sizeClass} ${className}`}
      style={{
        background: `linear-gradient(155deg, ${movie.posterPalette.from} 0%, ${movie.posterPalette.via} 55%, ${movie.posterPalette.to} 100%)`,
      }}
      aria-label={`${movie.title} (${movie.year})`}
    >
      <div className="flex items-center justify-between gap-1 opacity-90">
        <Film
          className={size === 'xs' ? 'w-3 h-3' : size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5'}
          style={{ color: movie.posterPalette.accent }}
          aria-hidden="true"
        />
        {size !== 'xs' && (
          <span
            className="font-mono text-[10px] font-semibold tabular-nums"
            style={{ color: movie.posterPalette.accent }}
          >
            {movie.year}
          </span>
        )}
      </div>

      {size !== 'xs' ? (
        <div className="min-w-0">
          <div
            className={`font-display font-bold leading-tight tracking-tight line-clamp-3 ${
              size === 'sm' ? 'text-[11px]' : size === 'md' ? 'text-base sm:text-lg' : 'text-xl'
            }`}
          >
            {movie.title}
          </div>
          {(size === 'md' || size === 'lg') && (
            <div className="mt-1.5 text-xs text-white/80 font-medium truncate">
              {movie.genres.slice(0, 2).join(' · ')}
            </div>
          )}
        </div>
      ) : (
        <div
          className="font-display font-extrabold text-xs leading-none tracking-wider"
          style={{ color: movie.posterPalette.accent }}
        >
          {movie.title.slice(0, 2).toUpperCase()}
        </div>
      )}
    </div>
  );
}
