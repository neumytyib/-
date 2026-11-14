import React, { useState } from 'react';
import { Moon, Palette, Search, Sun, X } from 'lucide-react';
import { POPULAR_TOPICS } from '../data/literaryCatalog';
import { Author, HomeCategoryFilter, ThemeMode, UserProfile, WorkItem } from '../types';
import { HorizontalCarousel } from './HorizontalCarousel';
import { ArticleCard, BookCard, PoemCard } from './WorkCards';

interface HomeViewProps {
  works: WorkItem[];
  authors: Author[];
  user: UserProfile;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCustomizer: () => void;
  onToggleFollow: (authorId: string) => void;
  onSelectWork: (work: WorkItem) => void;
  onQuickSearch: (query: string) => void;
  onOpenProfile: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  works,
  authors,
  user,
  theme,
  onToggleTheme,
  onOpenCustomizer,
  onToggleFollow,
  onSelectWork,
  onQuickSearch,
  onOpenProfile,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<HomeCategoryFilter>('all');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState('');

  const publishedWorks = works.filter((w) => !w.isDraft);
  const filteredWorks = activeTag
    ? publishedWorks.filter((w) => w.tags.includes(activeTag))
    : publishedWorks;

  const articles = filteredWorks.filter((w) => w.kind === 'article');
  const poems = filteredWorks.filter((w) => w.kind === 'poem');
  const novels = filteredWorks.filter((w) => w.kind === 'book' && w.genre === 'Романи');
  const fantasy = filteredWorks.filter((w) => w.kind === 'book' && w.genre === 'Фентезі');
  const otherBooks = filteredWorks.filter(
    (w) => w.kind === 'book' && w.genre !== 'Романи' && w.genre !== 'Фентезі',
  );

  const filterTabs: Array<{ id: HomeCategoryFilter; label: string }> = [
    { id: 'all', label: 'Усе' },
    { id: 'poem', label: 'Вірші' },
    { id: 'article', label: 'Статті' },
    { id: 'book', label: 'Книги' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onQuickSearch(searchInput.trim());
    }
  };

  return (
    <div className="flex-1 min-w-0">
      {/* Top Search Bar */}
      <header className="sticky top-0 z-20 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md px-5 sm:px-8 py-3.5">
        <div className="mx-auto max-w-[1280px] flex items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-secondary)]" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Пошук віршів, статей, книг та авторів"
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] py-2 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--accent)] focus:outline-none"
            />
          </form>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCustomizer}
              aria-label="Налаштувати кольори інтерфейсу"
              title="Налаштувати кольори інтерфейсу"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <Palette className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Перемкнути тему"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Відкрити профіль"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--tag-bg)] text-sm font-semibold text-[var(--tag-text)] hover:ring-2 hover:ring-[var(--accent)] transition-all cursor-pointer"
            >
              {user.initial}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content + Right Discovery Rail */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-7 pb-24 lg:pb-12 flex flex-col xl:flex-row gap-8 items-start">
        {/* Main Feed Column with Horizontal Carousels */}
        <div className="flex-1 min-w-0 w-full">
          {/* Greeting Header */}
          <div className="mb-6">
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              Добрий вечір, Олено
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Добірка для вас на сьогодні
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1">
              {filterTabs.map((tab) => {
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTag && (
              <div className="inline-flex items-center gap-2 rounded-lg bg-[var(--tag-bg)] px-3 py-1.5 text-xs font-medium text-[var(--tag-text)]">
                <span>Тема: {activeTag}</span>
                <button
                  type="button"
                  onClick={() => setActiveTag(null)}
                  aria-label="Скинути тему"
                  className="hover:opacity-75 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Carousels */}
          <div className="space-y-9">
            {(categoryFilter === 'all' || categoryFilter === 'article') && articles.length > 0 && (
              <HorizontalCarousel
                title="Статті"
                subtitle={`${articles.length} публікацій`}
                actionLabel="Усі"
                onActionClick={() => setCategoryFilter('article')}
                scrollStep={320}
              >
                {articles.map((article) => (
                  <ArticleCard key={article.id} item={article} onSelect={onSelectWork} />
                ))}
              </HorizontalCarousel>
            )}

            {(categoryFilter === 'all' || categoryFilter === 'poem') && poems.length > 0 && (
              <HorizontalCarousel
                title="Вірші"
                subtitle={`${poems.length} поезій`}
                actionLabel="Усі"
                onActionClick={() => setCategoryFilter('poem')}
                scrollStep={300}
              >
                {poems.map((poem) => (
                  <PoemCard key={poem.id} item={poem} onSelect={onSelectWork} />
                ))}
              </HorizontalCarousel>
            )}

            {(categoryFilter === 'all' || categoryFilter === 'book') &&
              (novels.length > 0 || fantasy.length > 0 || otherBooks.length > 0) && (
                <div className="space-y-7 pt-1">
                  <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-2.5">
                    <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      Книги
                    </h2>
                    <span className="text-xs text-[var(--text-secondary)]">За жанрами</span>
                  </div>

                  {novels.length > 0 && (
                    <HorizontalCarousel
                      title="Романи"
                      subtitle={`${novels.length} книг`}
                      actionLabel="Усі"
                      onActionClick={() => setCategoryFilter('book')}
                      scrollStep={340}
                    >
                      {novels.map((book) => (
                        <BookCard key={book.id} item={book} onSelect={onSelectWork} />
                      ))}
                    </HorizontalCarousel>
                  )}

                  {fantasy.length > 0 && (
                    <HorizontalCarousel
                      title="Фентезі"
                      subtitle={`${fantasy.length} книг`}
                      actionLabel="Усі"
                      onActionClick={() => setCategoryFilter('book')}
                      scrollStep={340}
                    >
                      {fantasy.map((book) => (
                        <BookCard key={book.id} item={book} onSelect={onSelectWork} />
                      ))}
                    </HorizontalCarousel>
                  )}

                  {otherBooks.length > 0 && (
                    <HorizontalCarousel
                      title="Нові видання"
                      subtitle={`${otherBooks.length} книг`}
                      actionLabel="Усі"
                      onActionClick={() => setCategoryFilter('book')}
                      scrollStep={340}
                    >
                      {otherBooks.map((book) => (
                        <BookCard key={book.id} item={book} onSelect={onSelectWork} />
                      ))}
                    </HorizontalCarousel>
                  )}
                </div>
              )}

            {filteredWorks.length === 0 && (
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-10 text-center">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  За темою «{activeTag}» поки немає творів у цій категорії.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag(null);
                    setCategoryFilter('all');
                  }}
                  className="mt-4 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                >
                  Показати всю добірку
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Authors & Popular Topics */}
        <aside className="w-full xl:w-[292px] shrink-0 space-y-6">
          {/* Authors for you */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
              Автори для вас
            </h2>
            <div className="space-y-3.5">
              {authors.slice(0, 3).map((author) => (
                <div key={author.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[#FDFDFF]"
                      style={{ backgroundColor: author.avatarBg }}
                    >
                      {author.initial}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {author.name}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] truncate">
                        {author.handle}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFollow(author.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      author.isFollowed
                        ? 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        : 'bg-[var(--tag-bg)] text-[var(--tag-text)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]'
                    }`}
                  >
                    {author.isFollowed ? 'Стежите' : 'Стежити'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Topics */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3.5">
              Популярні теми
            </h2>
            <div className="flex flex-wrap gap-2">
              {POPULAR_TOPICS.map((topic) => {
                const isSelected = activeTag === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setActiveTag(isSelected ? null : topic)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'bg-[var(--tag-bg)] text-[var(--tag-text)] hover:opacity-85'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
