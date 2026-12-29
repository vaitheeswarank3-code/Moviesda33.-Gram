import { ChevronRight } from 'lucide-react';
import type { AppView, BreadcrumbItem } from '../types/movie';

interface BreadcrumbBarProps {
  items: BreadcrumbItem[];
  onNavigate: (view: AppView) => void;
}

export function BreadcrumbBar({ items, onNavigate }: BreadcrumbBarProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="bg-white border border-slate-200 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-600"
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              )}
              {item.view && !isLast ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.view!)}
                  className="directory-link font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D75]"
                >
                  {item.label}
                </button>
              ) : (
                <span className="font-semibold text-[#18181B] truncate max-w-[260px] sm:max-w-[420px]">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
