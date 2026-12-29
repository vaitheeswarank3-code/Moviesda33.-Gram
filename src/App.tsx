import { useEffect, useMemo, useState } from 'react';
import { DIRECTORY_CATEGORIES, MOVIES_CATALOG } from './data/catalog';
import type { AppView, FormatEdition, SortOption, ViewLayout } from './types/movie';
import {
  buildBreadcrumbs,
  filterMoviesByView,
  sortMovies,
} from './utils/catalogLogic';
import { TopHeader } from './components/TopHeader';
import { SearchBar } from './components/SearchBar';
import { BreadcrumbBar } from './components/BreadcrumbBar';
import { DirectoryHome } from './components/DirectoryHome';
import { DirectoryListView } from './components/DirectoryListView';
import { AlphabetIndexView } from './components/AlphabetIndexView';
import { MovieDetailView } from './components/MovieDetailView';
import { FormatModal } from './components/FormatModal';
import { InfoModal, type InfoModalType } from './components/InfoModal';

const WATCHLIST_STORAGE_KEY = 'moviesda_directory_watchlist_v1';

function loadWatchlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export default function App() {
  const [view, setView] = useState<AppView>({ kind: 'home' });
  const [sort, setSort] = useState<SortOption>('newest');
  const [layout, setLayout] = useState<ViewLayout>('list');
  const [page, setPage] = useState<number>(1);
  const [watchlistIds, setWatchlistIds] = useState<string[]>(() => loadWatchlist());
  const [activeEdition, setActiveEdition] = useState<FormatEdition | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlistIds));
    } catch {
      // Ignore storage write errors
    }
  }, [watchlistIds]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    setPage(1);
    setActiveEdition(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleWatchlist = (movieId: string) => {
    setWatchlistIds((prev) =>
      prev.includes(movieId) ? prev.filter((id) => id !== movieId) : [...prev, movieId]
    );
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      navigate({ kind: 'home' });
      return;
    }
    navigate({ kind: 'search', query });
  };

  const breadcrumbs = useMemo(
    () => buildBreadcrumbs(view, DIRECTORY_CATEGORIES, MOVIES_CATALOG),
    [view]
  );

  const activeMovie = useMemo(() => {
    if (view.kind !== 'movie') return null;
    return MOVIES_CATALOG.find((m) => m.slug === view.slug) ?? null;
  }, [view]);

  const listMovies = useMemo(() => {
    const filtered = filterMoviesByView(MOVIES_CATALOG, view, watchlistIds);
    return sortMovies(filtered, sort);
  }, [view, watchlistIds, sort]);

  const currentSearchQuery = view.kind === 'search' ? view.query : '';

  const renderContent = () => {
    switch (view.kind) {
      case 'home':
        return (
          <DirectoryHome
            watchlistCount={watchlistIds.length}
            onNavigate={navigate}
            onOpenModal={setInfoModal}
          />
        );

      case 'az':
        return (
          <AlphabetIndexView
            movies={MOVIES_CATALOG}
            activeLetter={view.letter}
            onSelectLetter={(letter) => setView({ kind: 'az', letter })}
            onNavigate={navigate}
          />
        );

      case 'movie':
        if (!activeMovie) {
          return (
            <section className="bg-white p-8 text-center space-y-3 border-b border-slate-200">
              <h1 className="font-display text-lg font-bold text-[#18181B]">Title Not Found</h1>
              <p className="text-sm text-slate-600">
                The requested movie entry is not available in the directory.
              </p>
              <button
                type="button"
                onClick={() => navigate({ kind: 'home' })}
                className="moviesda-cta-btn px-5 py-2 text-sm font-semibold text-white rounded-full cursor-pointer"
              >
                Return Home
              </button>
            </section>
          );
        }
        return (
          <MovieDetailView
            movie={activeMovie}
            allMovies={MOVIES_CATALOG}
            isSaved={watchlistIds.includes(activeMovie.id)}
            onToggleWatchlist={toggleWatchlist}
            onSelectFormat={(edition) => setActiveEdition(edition)}
            onNavigate={navigate}
          />
        );

      case 'category': {
        const cat = DIRECTORY_CATEGORIES.find((c) => c.id === view.categoryId);
        return (
          <DirectoryListView
            title={cat?.label ?? 'Movies Directory'}
            description={cat?.description}
            movies={listMovies}
            sort={sort}
            layout={layout}
            page={page}
            watchlistIds={watchlistIds}
            emptyMessage="No titles found in this category."
            onSortChange={setSort}
            onLayoutChange={setLayout}
            onPageChange={setPage}
            onNavigate={navigate}
            onToggleWatchlist={toggleWatchlist}
            onResetToHome={() => navigate({ kind: 'home' })}
          />
        );
      }

      case 'latest':
        return (
          <DirectoryListView
            title="Latest Updates"
            description="All indexed Tamil movies and web series ordered by latest entry."
            movies={listMovies}
            sort={sort}
            layout={layout}
            page={page}
            watchlistIds={watchlistIds}
            emptyMessage="No recent updates available."
            onSortChange={setSort}
            onLayoutChange={setLayout}
            onPageChange={setPage}
            onNavigate={navigate}
            onToggleWatchlist={toggleWatchlist}
            onResetToHome={() => navigate({ kind: 'home' })}
          />
        );

      case 'year':
        return (
          <DirectoryListView
            title={`Tamil ${view.year} Movies`}
            description={`Indexed titles released in ${view.year}.`}
            movies={listMovies}
            sort={sort}
            layout={layout}
            page={page}
            watchlistIds={watchlistIds}
            emptyMessage={`No movies indexed for ${view.year}.`}
            onSortChange={setSort}
            onLayoutChange={setLayout}
            onPageChange={setPage}
            onNavigate={navigate}
            onToggleWatchlist={toggleWatchlist}
            onResetToHome={() => navigate({ kind: 'home' })}
          />
        );

      case 'genre':
        return (
          <DirectoryListView
            title={`${view.genre} Movies`}
            description={`Tamil cinema and series tagged with ${view.genre}.`}
            movies={listMovies}
            sort={sort}
            layout={layout}
            page={page}
            watchlistIds={watchlistIds}
            emptyMessage={`No movies found for genre "${view.genre}".`}
            onSortChange={setSort}
            onLayoutChange={setLayout}
            onPageChange={setPage}
            onNavigate={navigate}
            onToggleWatchlist={toggleWatchlist}
            onResetToHome={() => navigate({ kind: 'home' })}
          />
        );

      case 'search':
        return (
          <DirectoryListView
            title={`Search Results: "${view.query}"`}
            description="Matching titles, directors, cast members, genres, or years."
            movies={listMovies}
            sort={sort}
            layout={layout}
            page={page}
            watchlistIds={watchlistIds}
            emptyMessage={`No titles matched "${view.query}". Try a different title, actor, director, or year.`}
            onSortChange={setSort}
            onLayoutChange={setLayout}
            onPageChange={setPage}
            onNavigate={navigate}
            onToggleWatchlist={toggleWatchlist}
            onResetToHome={() => navigate({ kind: 'home' })}
          />
        );

      case 'watchlist':
        return (
          <DirectoryListView
            title="My Watchlist"
            description="Your saved movies and web series, stored locally in this browser."
            movies={listMovies}
            sort={sort}
            layout={layout}
            page={page}
            watchlistIds={watchlistIds}
            emptyMessage="Your watchlist is empty. Open any movie or tap the bookmark button to save titles here."
            onSortChange={setSort}
            onLayoutChange={setLayout}
            onPageChange={setPage}
            onNavigate={navigate}
            onToggleWatchlist={toggleWatchlist}
            onResetToHome={() => navigate({ kind: 'home' })}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#E9EDF1] text-[#18181B]">
      {/* Centered portal shell: full-bleed on mobile, crisp classic Moviesda.Mobi portal width on desktop */}
      <div className="w-full max-w-[780px] mx-auto min-h-screen flex flex-col bg-white shadow-[0_0_24px_rgba(15,23,42,0.08)]">
        <TopHeader onNavigate={navigate} />

        {/* Cream Telegram Announcement Strip matching reference screenshot */}
        <div className="bg-[#F9F2DF] border-b border-[#EAE1C8] px-3 py-2 text-center text-xs sm:text-[13px] font-medium text-[#C56E18]">
          <span>Join our </span>
          <button
            type="button"
            onClick={() => setInfoModal('telegram')}
            className="font-bold text-[#DC2626] hover:underline cursor-pointer"
          >
            Telegram Channel
          </button>
          <span> for the Latest Updates and News!</span>
        </div>

        <SearchBar
          initialQuery={currentSearchQuery}
          onSearch={handleSearch}
          onClear={() => navigate({ kind: 'home' })}
        />

        <main className="flex-1">
          {view.kind !== 'home' && (
            <div className="px-3 py-2 bg-[#F6F8FA] border-b border-[#E2E8F0]">
              <BreadcrumbBar items={breadcrumbs} onNavigate={navigate} />
            </div>
          )}

          {renderContent()}
        </main>

        {/* Classic Footer Link Row */}
        <footer className="mt-auto">
          <nav
            aria-label="Footer navigation"
            className="bg-[#F6F5F0] border-t border-[#E2DFD5] px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#262626] flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => navigate({ kind: 'home' })}
              className="hover:text-[#1474b8] hover:underline cursor-pointer"
            >
              Home
            </button>
            <span className="text-[#9CA3AF]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setInfoModal('contact')}
              className="hover:text-[#1474b8] hover:underline cursor-pointer"
            >
              Contact Us
            </button>
            <span className="text-[#9CA3AF]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setInfoModal('dmca')}
              className="hover:text-[#1474b8] hover:underline cursor-pointer"
            >
              DMCA
            </button>
          </nav>

          {/* Striped Sky-Blue Copyright Footer Bar */}
          <div className="moviesda-bar text-white text-center py-3 px-4 text-xs sm:text-[13px] font-bold leading-snug">
            <div>© moviesda33.gram</div>
            <div className="font-semibold text-white/95">All Right Reserved</div>
          </div>
        </footer>
      </div>

      <FormatModal
        movie={activeMovie}
        edition={activeEdition}
        onClose={() => setActiveEdition(null)}
      />

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />
    </div>
  );
}
