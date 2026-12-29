import { useEffect } from 'react';
import { Download, Tv, X } from 'lucide-react';
import type { FormatEdition, MovieItem } from '../types/movie';
import { buildInfoSheetText } from '../utils/catalogLogic';

interface FormatModalProps {
  movie: MovieItem | null;
  edition: FormatEdition | null;
  onClose: () => void;
}

export function FormatModal({ movie, edition, onClose }: FormatModalProps) {
  useEffect(() => {
    if (!movie || !edition) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [movie, edition, onClose]);

  if (!movie || !edition) return null;

  const handleDownloadSpec = () => {
    const text = buildInfoSheetText(movie, edition);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${movie.slug}-${edition.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const rows = [
    { label: 'Profile', value: edition.label },
    { label: 'Resolution', value: edition.resolution },
    { label: 'Video Codec', value: edition.codec },
    { label: 'Audio Channels', value: edition.audio },
    { label: 'Target Bitrate', value: edition.bitrate },
    { label: 'Typical Size', value: edition.approxSize },
    { label: 'Aspect Ratio', value: edition.aspectRatio },
    { label: 'Dynamic Range', value: edition.hdrSupport },
    { label: 'Subtitles', value: edition.subtitles },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[1px]"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="format-modal-title"
        className="w-full max-w-lg bg-white rounded border border-slate-300 shadow-xl overflow-hidden"
      >
        <div className="moviesda-bar text-white px-4 py-2.5 flex items-center justify-between gap-3">
          <h2 id="format-modal-title" className="font-display text-base font-bold truncate">
            {edition.label} — {movie.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close format specification dialog"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <dl className="divide-y divide-slate-100 text-sm">
            {rows.map((row) => (
              <div key={row.label} className="py-1.5 grid grid-cols-[130px_1fr] gap-2">
                <dt className="text-slate-500 font-medium">{row.label}</dt>
                <dd className="text-[#18181B] font-mono text-xs sm:text-[13px] font-medium self-center">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-xs text-slate-600 leading-relaxed bg-[#F8FAFC] border border-slate-200 rounded p-3">
            {edition.note}
          </p>

          <div className="flex items-start gap-2.5 text-xs text-slate-700 bg-amber-50 border border-amber-200 rounded p-3">
            <Tv className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="font-semibold text-amber-900">Where to Watch Officially:</strong>{' '}
              Available on <span className="font-semibold">{movie.officialPlatform}</span>. This directory provides reference technical specs only and never distributes pirated media files.
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={handleDownloadSpec}
              className="px-4 py-2 min-h-[40px] text-sm font-semibold bg-[#0F3D75] hover:bg-[#0B2E59] text-white rounded flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Save Spec Sheet (.txt)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] text-sm font-medium bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
