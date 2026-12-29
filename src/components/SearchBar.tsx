import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  initialQuery: string;
  onSearch: (query: string) => void;
  onClear?: () => void;
}

export function SearchBar({ initialQuery, onSearch, onClear }: SearchBarProps) {
  const [value, setValue] = useState(initialQuery);

  useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  const handleClear = () => {
    setValue('');
    if (onClear) {
      onClear();
    } else {
      onSearch('');
    }
  };

  return (
    <section className="bg-[#F2EFE4] px-4 py-5 text-center border-b border-[#DEDAD0]">
      <div className="font-display text-xl sm:text-2xl font-bold text-[#E91E63] leading-tight">
        moviesda33.gram
      </div>
      <div className="text-[11px] sm:text-xs text-[#4B4637] mt-0.5 mb-4">
        (Please Bookmark &amp; Search)
      </div>

      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search movies directory"
        className="max-w-md mx-auto flex flex-col items-center gap-3"
      >
        <div className="relative w-full">
          <label htmlFor="directory-search" className="sr-only">
            Search movies, web series
          </label>
          <input
            id="directory-search"
            type="search"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Search movies, web series..."
            className={`w-full h-11 pl-4 ${
              value ? 'pr-9' : 'pr-4'
            } text-sm bg-white text-[#18181B] border border-[#E0DDD4] rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.06)] focus:outline-none focus:border-[#1E88CE] focus:ring-2 focus:ring-[#1E88CE]/20 placeholder:text-[#78756C]`}
          />
          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[30px] min-h-[30px] flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="moviesda-cta-btn px-7 h-10 text-white text-xs sm:text-sm font-semibold rounded-full inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E88CE]"
        >
          <Search className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Search Movie</span>
        </button>
      </form>
    </section>
  );
}
