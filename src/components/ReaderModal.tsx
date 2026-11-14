import React, { useEffect, useState } from 'react';
import { Bookmark, Heart, Share2, X } from 'lucide-react';
import { WorkItem } from '../types';

interface ReaderModalProps {
  work: WorkItem | null;
  onClose: () => void;
  onToggleLike: (workId: string) => void;
  onToggleBookmark: (workId: string) => void;
  onShareToChat: (work: WorkItem) => void;
}

export const ReaderModal: React.FC<ReaderModalProps> = ({
  work,
  onClose,
  onToggleLike,
  onToggleBookmark,
  onShareToChat,
}) => {
  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);

  useEffect(() => {
    setSelectedChapterIdx(0);
  }, [work?.id]);

  if (!work) return null;

  const kindLabel =
    work.kind === 'poem'
      ? 'Вірш'
      : work.kind === 'article'
        ? 'Стаття'
        : work.genre || 'Книга';

  const hasChapters = work.kind === 'book' && work.chapters && work.chapters.length > 0;
  const activeChapter = hasChapters ? work.chapters![selectedChapterIdx] || work.chapters![0] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-title"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)]">
        {/* Top Close Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-[var(--tag-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--tag-text)]">
              {kindLabel}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              {work.publishedAt}
            </span>
            {work.readTime && (
              <>
                <span aria-hidden="true" className="text-xs text-[var(--text-secondary)]">
                  ·
                </span>
                <span className="text-xs text-[var(--text-secondary)] tabular-nums">
                  ≈ {work.readTime} читання
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити читання"
            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 sm:px-9 py-7 space-y-6">
          {work.coverImage && (
            <div className="h-52 w-full overflow-hidden rounded-xl border border-[var(--border-hairline)]">
              <img
                src={work.coverImage}
                alt={work.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div>
            <h2
              id="reader-title"
              className="font-serif-display text-3xl sm:text-4xl font-semibold leading-tight text-[var(--text-primary)]"
            >
              {work.title}
            </h2>

            {work.subtitle && (
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {work.subtitle}
              </p>
            )}

            <div className="mt-3 flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--tag-bg)] text-xs font-semibold text-[var(--tag-text)]">
                {work.authorInitial}
              </span>
              <span className="font-medium text-[var(--text-primary)]">
                {work.authorName}
              </span>
            </div>
          </div>

          {/* Book Chapters Switcher */}
          {hasChapters && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5 border-b border-[var(--border-hairline)] pb-3">
                {work.chapters!.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedChapterIdx(idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      idx === selectedChapterIdx
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {ch.title}
                  </button>
                ))}
              </div>
              {activeChapter && (
                <div className="space-y-4">
                  <h3 className="font-serif-display text-xl font-semibold text-[var(--text-primary)]">
                    {activeChapter.title}
                  </h3>
                  {activeChapter.blocks && activeChapter.blocks.length > 0 ? (
                    <div className="space-y-4">
                      {activeChapter.blocks.map((block) => {
                        if (block.type === 'paragraph') {
                          return (
                            <p
                              key={block.id}
                              className="whitespace-pre-line text-[15px] leading-[1.75] text-[var(--text-primary)]"
                            >
                              {block.content}
                            </p>
                          );
                        }
                        if (block.type === 'heading') {
                          return (
                            <h4
                              key={block.id}
                              className="font-serif-display text-lg font-semibold text-[var(--text-primary)] pt-1"
                            >
                              {block.content}
                            </h4>
                          );
                        }
                        if (block.type === 'quote') {
                          return (
                            <blockquote
                              key={block.id}
                              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 font-serif-display italic text-base leading-relaxed text-[var(--text-primary)]"
                            >
                              «{block.content}»
                            </blockquote>
                          );
                        }
                        if (block.type === 'image') {
                          return (
                            <figure key={block.id} className="space-y-2">
                              <img
                                src={block.content}
                                alt={block.caption || activeChapter.title}
                                referrerPolicy="no-referrer"
                                className="h-52 w-full rounded-xl object-cover border border-[var(--border-hairline)]"
                              />
                              {block.caption && (
                                <figcaption className="text-center text-xs text-[var(--text-secondary)]">
                                  {block.caption}
                                </figcaption>
                              )}
                            </figure>
                          );
                        }
                        return (
                          <div key={block.id} className="flex items-center justify-center gap-4 py-2">
                            <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                            <span className="text-xs tracking-[0.4em] text-[var(--text-secondary)]">
                              ···
                            </span>
                            <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="whitespace-pre-line text-[15px] leading-[1.75] text-[var(--text-primary)]">
                      {activeChapter.content}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Structured Article Blocks */}
          {!hasChapters && work.articleBlocks && work.articleBlocks.length > 0 && (
            <div className="space-y-5">
              {work.articleBlocks.map((block) => {
                if (block.type === 'paragraph') {
                  return (
                    <p
                      key={block.id}
                      className="whitespace-pre-line text-[15px] leading-[1.75] text-[var(--text-primary)]"
                    >
                      {block.content}
                    </p>
                  );
                }
                if (block.type === 'heading') {
                  return (
                    <h3
                      key={block.id}
                      className="font-serif-display text-2xl font-semibold text-[var(--text-primary)] pt-1"
                    >
                      {block.content}
                    </h3>
                  );
                }
                if (block.type === 'quote') {
                  return (
                    <blockquote
                      key={block.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 font-serif-display italic text-lg leading-relaxed text-[var(--text-primary)]"
                    >
                      «{block.content}»
                    </blockquote>
                  );
                }
                if (block.type === 'image') {
                  return (
                    <figure key={block.id} className="space-y-2">
                      <img
                        src={block.content}
                        alt={block.caption || work.title}
                        referrerPolicy="no-referrer"
                        className="h-56 w-full rounded-xl object-cover border border-[var(--border-hairline)]"
                      />
                      {block.caption && (
                        <figcaption className="text-center text-xs text-[var(--text-secondary)]">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                return (
                  <div key={block.id} className="flex items-center justify-center gap-4 py-2">
                    <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                    <span className="text-xs tracking-[0.4em] text-[var(--text-secondary)]">
                      ···
                    </span>
                    <span className="h-px flex-1 bg-[var(--border-hairline)]" />
                  </div>
                );
              })}
            </div>
          )}

          {/* Standard Poem / Plain Text Body */}
          {!hasChapters && (!work.articleBlocks || work.articleBlocks.length === 0) && (
            <div
              className={`whitespace-pre-line text-[var(--text-primary)] ${
                work.kind === 'poem'
                  ? 'font-serif-display text-lg leading-loose'
                  : 'text-[15px] leading-[1.75]'
              }`}
            >
              {work.body}
            </div>
          )}

          {work.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {work.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[var(--tag-bg)] px-2.5 py-1 text-xs font-medium text-[var(--tag-text)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-6 py-3.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLike(work.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                work.isLiked
                  ? 'border-[var(--accent)] bg-[var(--tag-bg)] text-[var(--tag-text)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${work.isLiked ? 'fill-current' : ''}`} />
              <span className="tabular-nums">{work.likes}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(work.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                work.isBookmarked
                  ? 'border-[var(--accent)] bg-[var(--tag-bg)] text-[var(--tag-text)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${work.isBookmarked ? 'fill-current' : ''}`}
              />
              <span>{work.isBookmarked ? 'Збережено' : 'Зберегти'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onShareToChat(work)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Поділитися в чаті</span>
          </button>
        </div>
      </div>
    </div>
  );
};
