import { useEffect, useState } from 'react';
import { CheckCircle2, Info, Mail, Send, ShieldCheck, Tv, X } from 'lucide-react';

export type InfoModalType = 'request' | 'contact' | 'dmca' | 'telegram' | 'formats' | null;

interface MovieRequestEntry {
  id: string;
  title: string;
  year: string;
  language: string;
  createdAt: string;
}

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

const REQUESTS_KEY = 'moviesda_movie_requests_v1';

function loadRequests(): MovieRequestEntry[] {
  try {
    const raw = window.localStorage.getItem(REQUESTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  const [reqTitle, setReqTitle] = useState('');
  const [reqYear, setReqYear] = useState('2026');
  const [reqLang, setReqLang] = useState('Tamil');
  const [reqError, setReqError] = useState('');
  const [reqSubmitted, setReqSubmitted] = useState(false);
  const [requests, setRequests] = useState<MovieRequestEntry[]>(() => loadRequests());

  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    if (!type) return;
    setReqSubmitted(false);
    setReqError('');
    setContactSent(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reqTitle.trim();
    if (!trimmed) {
      setReqError('Please enter a movie or series title.');
      return;
    }
    const entry: MovieRequestEntry = {
      id: `req-${Date.now()}`,
      title: trimmed,
      year: reqYear.trim() || '2026',
      language: reqLang,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const next = [entry, ...requests].slice(0, 10);
    setRequests(next);
    try {
      window.localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
    setReqTitle('');
    setReqError('');
    setReqSubmitted(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.trim()) return;
    setContactSent(true);
    setContactEmail('');
    setContactMsg('');
  };

  const titles: Record<Exclude<InfoModalType, null>, string> = {
    request: 'Make Movie Request',
    contact: 'Contact Us',
    dmca: 'DMCA & Legal Notice',
    telegram: 'Latest Updates Channel',
    formats: 'Format & Streaming Quality Guide',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-modal-title"
        className="w-full max-w-md bg-white rounded border border-slate-300 shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="moviesda-bar text-white px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
          <h2 id="info-modal-title" className="font-display text-sm sm:text-base font-bold">
            {titles[type]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto text-sm text-slate-700 space-y-4">
          {type === 'request' && (
            <>
              <p className="text-xs text-slate-600 leading-relaxed">
                Request a Tamil movie, dubbed film, or web series to be indexed with metadata and format specifications. Saved locally in your browser.
              </p>

              <form onSubmit={handleRequestSubmit} className="space-y-3">
                <div>
                  <label htmlFor="req-title" className="block text-xs font-semibold text-slate-700 mb-1">
                    Movie / Series Title
                  </label>
                  <input
                    id="req-title"
                    type="text"
                    value={reqTitle}
                    onChange={(e) => {
                      setReqTitle(e.target.value);
                      setReqError('');
                    }}
                    placeholder="e.g., Marudham"
                    className="w-full h-10 px-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#1980c8]"
                  />
                  {reqError && <p className="mt-1 text-xs text-red-600 font-medium">{reqError}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="req-year" className="block text-xs font-semibold text-slate-700 mb-1">
                      Release Year
                    </label>
                    <input
                      id="req-year"
                      type="text"
                      value={reqYear}
                      onChange={(e) => setReqYear(e.target.value)}
                      className="w-full h-10 px-3 text-sm font-mono border border-slate-300 rounded focus:outline-none focus:border-[#1980c8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="req-lang" className="block text-xs font-semibold text-slate-700 mb-1">
                      Audio Language
                    </label>
                    <select
                      id="req-lang"
                      value={reqLang}
                      onChange={(e) => setReqLang(e.target.value)}
                      className="w-full h-10 px-2.5 text-sm border border-slate-300 rounded bg-white focus:outline-none focus:border-[#1980c8]"
                    >
                      <option value="Tamil">Tamil</option>
                      <option value="Tamil Dubbed">Tamil Dubbed</option>
                      <option value="Web Series">Web Series</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="moviesda-cta-btn w-full h-10 text-sm font-semibold text-white rounded-full cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Submit Request</span>
                </button>
              </form>

              {reqSubmitted && (
                <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded p-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request saved to your local catalog request queue.</span>
                </div>
              )}

              {requests.length > 0 && (
                <div className="pt-2 border-t border-slate-200">
                  <h3 className="text-xs font-bold text-slate-800 mb-2">Recent Requests ({requests.length})</h3>
                  <ul className="divide-y divide-slate-100 text-xs">
                    {requests.map((r) => (
                      <li key={r.id} className="py-1.5 flex items-center justify-between gap-2">
                        <span className="font-medium text-slate-800 truncate">{r.title} ({r.year})</span>
                        <span className="text-slate-500 font-mono shrink-0">{r.language}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {type === 'contact' && (
            <>
              <div className="flex items-start gap-2.5 text-xs bg-[#F3F7FB] border border-slate-200 rounded p-3">
                <Mail className="w-4 h-4 text-[#1474b8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Send feedback about metadata corrections, broken listings, or official platform updates.</span>
              </div>
              {contactSent ? (
                <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded p-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Thank you — your message was recorded in this preview session.</span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-10 px-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#1980c8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Describe a metadata fix or question..."
                      className="w-full p-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#1980c8]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="moviesda-cta-btn w-full h-10 text-sm font-semibold text-white rounded-full cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </>
          )}

          {type === 'dmca' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded p-3 text-amber-900">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>Informational Directory Notice:</strong> This web application does not host, stream, or link to any copyrighted video or audio files.
                </p>
              </div>
              <p>
                All catalog entries show informational metadata (synopsis, genre, runtime, release year, audio/video encoding specs, and official platform availability). Always watch films via licensed theaters and official OTT streaming services.
              </p>
              <p>
                For takedown inquiries regarding any text or metadata listed on this preview catalog, please submit details through the Contact Us dialog.
              </p>
            </div>
          )}

          {type === 'telegram' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5 bg-[#FBF2DC] border border-amber-200 rounded p-3 text-[#7A3F10]">
                <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>Daily Catalog Updates:</strong> Bookmark this directory and use the <strong>Latest Updates</strong> folder or the search bar above to see newly indexed Tamil releases and web series.
                </p>
              </div>
              <p className="text-slate-600">
                External messaging links are omitted in this safe demo build. Use the Watchlist feature to keep track of titles you want to watch on official platforms.
              </p>
            </div>
          )}

          {type === 'formats' && (
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5 bg-[#F3F7FB] border border-slate-200 rounded p-3">
                <Tv className="w-4 h-4 text-[#1474b8] shrink-0 mt-0.5" aria-hidden="true" />
                <p>Reference video quality profiles listed across the moviesda33.gram catalog:</p>
              </div>
              <ul className="divide-y divide-slate-200 border border-slate-200 rounded overflow-hidden">
                <li className="p-2.5 flex justify-between gap-2 bg-white">
                  <strong className="text-slate-800">4K Ultra HD (2160p)</strong>
                  <span className="font-mono text-slate-600">HEVC · HDR10 · 15–22 Mbps</span>
                </li>
                <li className="p-2.5 flex justify-between gap-2 bg-[#F8FAFC]">
                  <strong className="text-slate-800">Full HD (1080p)</strong>
                  <span className="font-mono text-slate-600">H.264 · 5.1 · 6–8 Mbps</span>
                </li>
                <li className="p-2.5 flex justify-between gap-2 bg-white">
                  <strong className="text-slate-800">HD (720p)</strong>
                  <span className="font-mono text-slate-600">H.264 · 2.0 · 2.5–4 Mbps</span>
                </li>
                <li className="p-2.5 flex justify-between gap-2 bg-[#F8FAFC]">
                  <strong className="text-slate-800">Standard (480p)</strong>
                  <span className="font-mono text-slate-600">H.264 · 2.0 · 0.9–1.5 Mbps</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
