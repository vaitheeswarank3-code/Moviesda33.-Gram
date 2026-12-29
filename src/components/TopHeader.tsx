import type { AppView } from '../types/movie';

interface TopHeaderProps {
  onNavigate: (view: AppView) => void;
}

export function TopHeader({ onNavigate }: TopHeaderProps) {
  return (
    <header className="moviesda-bar text-white text-center py-3 px-4 border-b border-[#126da8]">
      <button
        type="button"
        onClick={() => onNavigate({ kind: 'home' })}
        className="inline-flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
      >
        <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-tight">
          moviesda33.gram
        </span>
        <span className="text-[11px] sm:text-xs font-medium text-white/95 tracking-wide mt-0.5">
          Name Of Quality
        </span>
      </button>
    </header>
  );
}
