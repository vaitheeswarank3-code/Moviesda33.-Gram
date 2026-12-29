import { Folder } from 'lucide-react';
import type { AppView } from '../types/movie';
import type { InfoModalType } from './InfoModal';

interface DirectoryHomeProps {
  watchlistCount: number;
  onNavigate: (view: AppView) => void;
  onOpenModal: (modal: InfoModalType) => void;
}

interface FolderLinkRow {
  label: string;
  onClick: () => void;
}

function FolderIcon() {
  return (
    <Folder
      className="w-[18px] h-[18px] shrink-0 text-[#E09B1F] fill-[#FCD96E]"
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}

export function DirectoryHome({
  watchlistCount,
  onNavigate,
  onOpenModal,
}: DirectoryHomeProps) {
  const tamilMoviesRows: FolderLinkRow[] = [
    { label: 'Tamil 2026 Movies', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-2026' }) },
    { label: 'Tamil Web Series (Latest)', onClick: () => onNavigate({ kind: 'category', categoryId: 'web-series' }) },
    { label: 'Tamil A to Z Movies', onClick: () => onNavigate({ kind: 'az', letter: 'A' }) },
    { label: 'Tamil 2025 Movies', onClick: () => onNavigate({ kind: 'year', year: 2025 }) },
    { label: 'Tamil 2024 Movies', onClick: () => onNavigate({ kind: 'year', year: 2024 }) },
    { label: 'Tamil 2023 Movies', onClick: () => onNavigate({ kind: 'year', year: 2023 }) },
    { label: 'Tamil 2022 Movies', onClick: () => onNavigate({ kind: 'year', year: 2022 }) },
    { label: 'Tamil 2021 Movies', onClick: () => onNavigate({ kind: 'year', year: 2021 }) },
    { label: 'Tamil 2020 Movies', onClick: () => onNavigate({ kind: 'year', year: 2020 }) },
    { label: 'Browse Movies all Years', onClick: () => onNavigate({ kind: 'latest' }) },
    { label: 'Tamil Movies Collection', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-classics' }) },
    { label: 'Tamil HD Mobile Movies', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-hd' }) },
    { label: 'Tamil Classic HD Movies', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-classics' }) },
  ];

  const usefulCategoryRows: FolderLinkRow[] = [
    { label: 'Tamil Dubbed Movies [Hollywood]', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-dubbed' }) },
    { label: 'Tamil Daily Movies', onClick: () => onNavigate({ kind: 'latest' }) },
    {
      label: watchlistCount > 0 ? `My Watchlist (${watchlistCount} Saved)` : 'My Watchlist',
      onClick: () => onNavigate({ kind: 'watchlist' }),
    },
    { label: 'Make Movie Request', onClick: () => onOpenModal('request') },
    { label: 'Format & Streaming Quality Guide', onClick: () => onOpenModal('formats') },
  ];

  const quickButtons: { label: string; onClick: () => void }[] = [
    { label: 'Tamil Web Series (New)', onClick: () => onNavigate({ kind: 'category', categoryId: 'web-series' }) },
    { label: 'Tamil HD Collections', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-hd' }) },
    { label: 'moviesda33.gram 2026 Tamil Movies', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-2026' }) },
    { label: 'Tamil Dubbed Movies', onClick: () => onNavigate({ kind: 'category', categoryId: 'tamil-dubbed' }) },
  ];

  return (
    <div className="bg-white">
      {/* Latest Movie Updates (matches reference striped blue header + soft gray text block) */}
      <section>
        <div className="moviesda-bar text-white text-center py-2.5 px-4">
          <h2 className="font-display text-sm sm:text-[15px] font-bold">
            Latest Movie Updates
          </h2>
        </div>

        <div className="bg-[#DFE5EA] px-4 py-4 space-y-4 text-[#1F2429]">
          <div>
            <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#14181D] mb-1">
              moviesda33.gram
            </h3>
            <p className="text-[13px] sm:text-sm leading-relaxed">
              moviesda33.gram 2026 Tamil Movies Catalog — Tamil HD Movies Index, Tamil New Releases, Tamil Dubbed Editions, and Web Series organized cleanly by year with 720p, 1080p, and 4K HDR reference specs.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#14181D] mb-1">
              moviesda33.gram 2026
            </h3>
            <p className="text-[13px] sm:text-sm leading-relaxed">
              Browse the latest Tamil Movies 2026, Tamil Dubbed Movies 2026, and new Tamil Web Series updated regularly. Inspect audio codecs, subtitle languages, runtimes, and official streaming availability for every indexed title.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#14181D] mb-1">
              moviesda33.gram 2027 Tamil Movies
            </h3>
            <p className="text-[13px] sm:text-sm leading-relaxed">
              Save upcoming and favorite films to your personal Watchlist or submit catalog requests anytime. Fast, lightweight directory layout built for mobile and desktop browsing.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#14181D] mb-1">
              Explore Tamil Movies 2026
            </h3>
            <p className="text-[13px] sm:text-sm leading-relaxed">
              Explore the latest Tamil releases, classic restored gems, new Kollywood entries, dubbed cinema, and original series across every genre in one simple index.
            </p>
          </div>
        </div>
      </section>

      {/* Tamil Movies Folder Directory */}
      <section>
        <div className="moviesda-bar text-white text-center py-2.5 px-4">
          <h2 className="font-display text-sm sm:text-[15px] font-bold">
            Tamil Movies
          </h2>
        </div>

        <ul className="bg-white divide-y divide-[#E4E7EB]" aria-label="Tamil movies categories">
          {tamilMoviesRows.map((row) => (
            <li key={row.label}>
              <button
                type="button"
                onClick={row.onClick}
                className="w-full px-3.5 py-2.5 min-h-[42px] flex items-center gap-2.5 text-left text-[13.5px] sm:text-sm font-medium text-[#2A2E33] hover:bg-[#F3F8FC] hover:text-[#1474b8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1E88CE]"
              >
                <FolderIcon />
                <span>{row.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Useful Categories */}
      <section>
        <div className="moviesda-bar text-white text-center py-2.5 px-4">
          <h2 className="font-display text-sm sm:text-[15px] font-bold">
            Useful Categories
          </h2>
        </div>

        <ul className="bg-white divide-y divide-[#E4E7EB]" aria-label="Useful categories">
          {usefulCategoryRows.map((row) => (
            <li key={row.label}>
              <button
                type="button"
                onClick={row.onClick}
                className="w-full px-3.5 py-2.5 min-h-[42px] flex items-center gap-2.5 text-left text-[13.5px] sm:text-sm font-medium text-[#2A2E33] hover:bg-[#F3F8FC] hover:text-[#1474b8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1E88CE]"
              >
                <FolderIcon />
                <span>{row.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Our Useful Links */}
      <section>
        <div className="moviesda-bar text-white text-center py-2.5 px-4">
          <h2 className="font-display text-sm sm:text-[15px] font-bold">
            Our Useful Links
          </h2>
        </div>

        <div className="bg-[#E2E8ED] px-3 py-5">
          <div className="max-w-[400px] mx-auto grid grid-cols-2 gap-2.5">
            {quickButtons.map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={btn.onClick}
                className="px-2.5 py-2.5 min-h-[40px] text-[11.5px] sm:text-xs font-semibold text-[#1E293B] bg-white border border-[#D4DCE3] rounded-md shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:border-[#1E88CE] hover:text-[#1474b8] transition-colors cursor-pointer leading-tight text-center"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Official Website */}
      <section>
        <div className="moviesda-bar text-white text-center py-2.5 px-4">
          <h2 className="font-display text-sm sm:text-[15px] font-bold">
            Official Website
          </h2>
        </div>

        <div className="bg-[#DFE5EA] px-4 py-4 text-[13px] sm:text-sm text-[#1F2429] leading-relaxed">
          moviesda33.gram is an informational catalog directory for browsing Tamil movies, Tamil dubbed releases, and Tamil web series. Explore titles from 2020 through 2026 across action, romance, comedy, thriller, and drama — complete with synopsis, cast, runtime, and licensed platform availability.
        </div>
      </section>

      {/* About this Page (exact blue header bar + green keywords text from screenshot) */}
      <section className="bg-white border-t border-white">
        <div className="moviesda-bar text-white px-3 py-1.5 text-xs font-semibold">
          About this Page:
        </div>
        <div className="px-3.5 py-3 bg-[#F6F5F0] text-[12.5px] sm:text-[13px] font-medium text-[#117A1A] leading-relaxed">
          moviesda33.gram Tamil Movies Directory, moviesda33.gram 2026 Tamil Movies Guide, Tamil Latest Releases Catalog, Tamil Dubbed Movies, Tamil Web Series, 480p / 720p / 1080p / 2160p 4K Reference Specs
        </div>
      </section>
    </div>
  );
}
