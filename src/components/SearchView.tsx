import React, { useMemo, useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { POPULAR_TOPICS } from '../data/literaryCatalog';
import { Author, HomeCategoryFilter, WorkItem } from '../types';
import { ArticleCard, BookCard, PoemCard } from './WorkCards';

interface SearchViewProps {
  initialQuery: string;
  works: WorkItem[];
  authors: Author[];
  onToggleFollow: (authorId: string) => void;
  onSelectWork: (work: WorkItem) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  initialQuery,
  works,
  authors,
  onToggleFollow,
  onSelectWork,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [kindFilter, setKindFilter] = useState<HomeCategoryFilter>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const published = useMemo(() => works.filter((w) => !w.isDraft), [works]);

  const normalized = query.trim().toLowerCase();

  const matchedAuthors = useMemo(() => {
    if (!normalized) return authors;
    return authors.filter(
      (a) =>
        a.name.toLowerCase().includes(normalized) ||
        a.handle.toLowerCase().includes(normalized) ||
        a.city.toLowerCase().includes(normalized),
    );
  }, [authors, normalized]);

  const matchedWorks = useMemo(() => {
    return published.filter((w) => {
      if (kindFilter !== 'all' && w.kind !== kindFilter) return false;
      if (selectedTag && !w.tags.includes(selectedTag)) return false;
      if (!normalized) return true;
      return (
        w.title.toLowerCase().includes(normalized) ||
        w.excerpt.toLowerCase().includes(normalized) ||
        w.authorName.toLowerCase().includes(normalized) ||
        w.tags.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [published, kindFilter, selectedTag, normalized]);

  const tabs: Array<{ id: HomeCategoryFilter; label: string }> = [
    { id: 'all', label: 'Усе' },
    { id: 'poem', label: 'Вірші' },
    { id: 'article', label: 'Статті' },
    { id: 'book', label: 'Книги' },
  ];

  return (
    <div className="flex-1 min-w-0 px-5 sm:px-8 py-7 pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1120px] space-y-7">
        <div>
          <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Пошук у бібліотеці
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Знаходьте вірші, есеї, книги та українських авторів за назвою чи настроєм
          </p>
        </div>

        {/* Search input */}
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-secondary)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Введіть назву твору, рядок, ім’я автора або #тему…"
            className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] py-3 pl-11 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Очистити пошук"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filters & Topics */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setKindFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  kindFilter === tab.id
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {POPULAR_TOPICS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'bg-[var(--tag-bg)] text-[var(--tag-text)] hover:opacity-85'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Matched Authors */}
        {matchedAuthors.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">Автори</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {matchedAuthors.map((author) => (
                <div
                  key={author.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-[#FDFDFF]"
                        style={{ backgroundColor: author.avatarBg }}
                      >
                        {author.initial}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                          {author.name}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] truncate">
                          {author.handle} · {author.city}
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                      {author.bio}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[var(--border-hairline)]">
                    <span className="text-xs text-[var(--text-secondary)] tabular-nums">
                      {author.worksCount} творів
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFollow(author.id)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        author.isFollowed
                          ? 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                          : 'bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]'
                      }`}
                    >
                      {author.isFollowed ? 'Стежите' : 'Стежити'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Matched Works */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Твори ({matchedWorks.length})
            </h2>
          </div>

          {matchedWorks.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-10 text-center">
              <p className="text-sm text-[var(--text-secondary)]">
                Нічого не знайдено за вашим запитом. Спробуйте змінити ключове слово або тему.
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-5">
              {matchedWorks.map((item) => {
                if (item.kind === 'article') {
                  return <ArticleCard key={item.id} item={item} onSelect={onSelectWork} />;
                }
                if (item.kind === 'poem') {
                  return <PoemCard key={item.id} item={item} onSelect={onSelectWork} />;
                }
                return <BookCard key={item.id} item={item} onSelect={onSelectWork} />;
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
