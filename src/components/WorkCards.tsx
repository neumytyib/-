import React from 'react';
import { BookOpen, Feather, FileText } from 'lucide-react';
import { WorkItem } from '../types';

interface WorkCardProps {
  item: WorkItem;
  onSelect: (item: WorkItem) => void;
  compact?: boolean;
}

export const ArticleCard: React.FC<WorkCardProps> = ({ item, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group snap-start shrink-0 w-[268px] sm:w-[288px] flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-left transition-all duration-200 ease-out hover:scale-[1.025] hover:border-[var(--accent)]/60 will-change-transform cursor-pointer"
    >
      <div className="relative h-32 w-full overflow-hidden bg-[var(--bg-subtle)]">
        {item.coverImage ? (
          <img
            src={item.coverImage}
            alt={item.title}
            referrerPolicy="no-referrer"
            draggable={false}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[var(--text-secondary)]">
            <FileText className="h-7 w-7 opacity-40" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
        />
        <span className="absolute left-3 bottom-2.5 inline-flex items-center rounded-md bg-[var(--tag-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--tag-text)]">
          Стаття
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="text-[15px] font-semibold leading-snug text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
          {item.title}
        </h3>

        <div className="mt-3 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--tag-bg)] text-[10px] font-semibold text-[var(--tag-text)]">
            {item.authorInitial}
          </span>
          <span className="truncate">{item.authorName}</span>
          {item.readTime && (
            <>
              <span aria-hidden="true">·</span>
              <span className="shrink-0 tabular-nums">{item.readTime}</span>
            </>
          )}
        </div>
      </div>
    </button>
  );
};

export const PoemCard: React.FC<WorkCardProps> = ({ item, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group snap-start shrink-0 w-[256px] sm:w-[272px] h-[276px] relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-left transition-all duration-200 ease-out hover:scale-[1.025] hover:border-[var(--accent)]/60 will-change-transform cursor-pointer"
    >
      {item.coverImage ? (
        <img
          src={item.coverImage}
          alt={item.title}
          referrerPolicy="no-referrer"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
          <Feather className="h-8 w-8 opacity-30" />
        </div>
      )}

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#15151C]/92 via-[#15151C]/60 to-[#15151C]/20"
      />

      <div className="relative z-10 flex h-full flex-col justify-end p-4">
        <div className="mb-2">
          <span className="inline-flex items-center rounded-md bg-[var(--tag-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--tag-text)]">
            Вірш
          </span>
        </div>

        <h3 className="font-serif-display text-xl font-semibold leading-tight text-[#FDFDFF] line-clamp-2">
          {item.title}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-[#E8E8F2]/85 line-clamp-2">
          {item.excerpt}
        </p>

        <div className="mt-3 pt-2 border-t border-white/15 flex items-center justify-between text-xs text-[#E8E8F2]/80">
          <span className="truncate">{item.authorName}</span>
          <span className="shrink-0 tabular-nums">{item.publishedAt}</span>
        </div>
      </div>
    </button>
  );
};

export const BookCard: React.FC<WorkCardProps> = ({ item, onSelect }) => {
  const spineBg = item.bookSpineColor || '#3D3B46';
  const accentText = item.bookAccentColor || '#E3E4F5';

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group snap-start shrink-0 w-[150px] sm:w-[162px] flex flex-col text-left transition-transform duration-200 ease-out hover:scale-[1.03] will-change-transform cursor-pointer"
    >
      <div
        className="relative aspect-[3/4.3] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] p-3.5 flex flex-col justify-between transition-colors duration-200 group-hover:border-[var(--accent)]/60"
        style={{ backgroundColor: spineBg }}
      >
        {item.coverImage && (
          <>
            <img
              src={item.coverImage}
              alt={item.title}
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#15151C]/85 via-[#15151C]/35 to-[#15151C]/20"
            />
          </>
        )}

        {/* Subtle book spine groove */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-2.5 w-px bg-white/15"
        />
        <div className="relative z-10 pl-2 flex items-center justify-between">
          <span
            className="text-[10px] font-medium tracking-wide opacity-85"
            style={{ color: accentText }}
          >
            {item.genre || 'Книга'}
          </span>
          <BookOpen className="h-3.5 w-3.5 opacity-65" style={{ color: accentText }} />
        </div>

        <div className="relative z-10 pl-2 my-auto">
          <h3
            className="font-serif-display text-base font-semibold leading-snug line-clamp-3"
            style={{ color: '#FDFDFF' }}
          >
            {item.title}
          </h3>
        </div>

        <div
          className="relative z-10 pl-2 text-[11px] opacity-85 truncate"
          style={{ color: accentText }}
        >
          {item.authorName}
        </div>
      </div>

      <div className="mt-2.5 px-0.5">
        <div className="text-sm font-semibold leading-tight text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">
          {item.title}
        </div>
        <div className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
          {item.authorName}
        </div>
      </div>
    </button>
  );
};
