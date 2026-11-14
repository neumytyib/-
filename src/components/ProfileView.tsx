import React, { useState } from 'react';
import { BarChart3, MapPin, Pencil, X } from 'lucide-react';
import { UserProfile, WorkItem } from '../types';
import { HorizontalCarousel } from './HorizontalCarousel';
import { ArticleCard, BookCard, PoemCard } from './WorkCards';

interface ProfileViewProps {
  user: UserProfile;
  works: WorkItem[];
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  onSelectWork: (work: WorkItem) => void;
  onEditDraft: (draft: WorkItem) => void;
}

type ProfileTab = 'all' | 'poem' | 'article' | 'book' | 'draft';

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  works,
  onUpdateProfile,
  onSelectWork,
  onEditDraft,
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('all');
  const [isEditing, setIsEditing] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const [draftName, setDraftName] = useState(user.name);
  const [draftCity, setDraftCity] = useState(user.city);
  const [draftBio, setDraftBio] = useState(user.bio);

  const myWorks = works.filter((w) => w.authorId === user.id || w.authorName === user.name);
  const myPoems = myWorks.filter((w) => !w.isDraft && w.kind === 'poem');
  const myArticles = myWorks.filter((w) => !w.isDraft && w.kind === 'article');
  const myBooks = myWorks.filter((w) => !w.isDraft && w.kind === 'book');
  const myDrafts = myWorks.filter((w) => w.isDraft);

  const totalLikes = myWorks.reduce((sum, item) => sum + item.likes, 0);

  const tabs: Array<{ id: ProfileTab; label: string }> = [
    { id: 'all', label: 'Усі твори' },
    { id: 'poem', label: 'Вірші' },
    { id: 'article', label: 'Статті' },
    { id: 'book', label: 'Книги' },
    { id: 'draft', label: `Чернетки (${myDrafts.length})` },
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: draftName.trim() || user.name,
      city: draftCity.trim() || user.city,
      bio: draftBio.trim() || user.bio,
      initial: (draftName.trim() || user.name).charAt(0).toUpperCase(),
    });
    setIsEditing(false);
  };

  return (
    <div className="flex-1 min-w-0 px-5 sm:px-8 py-7 pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1160px] space-y-8">
        {/* Author Header */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[var(--tag-bg)] font-serif-display text-3xl font-semibold text-[var(--tag-text)]">
                {user.initial}
              </div>

              <div className="max-w-xl">
                <h1 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  {user.name}
                </h1>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <span>{user.handle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {user.city}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
                  {user.bio}
                </p>

                {/* Tabular stats */}
                <div className="mt-5 flex flex-wrap items-center gap-7 pt-4 border-t border-[var(--border-hairline)]">
                  <div>
                    <div className="text-lg font-semibold tabular-nums text-[var(--text-primary)]">
                      {user.worksCount}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">Твори</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold tabular-nums text-[var(--text-primary)]">
                      {user.followersLabel}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">Читачі</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold tabular-nums text-[var(--text-primary)]">
                      {user.followingCount}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">Підписки</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setDraftName(user.name);
                  setDraftCity(user.city);
                  setDraftBio(user.bio);
                  setIsEditing(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Редагувати профіль</span>
              </button>

              <button
                type="button"
                onClick={() => setShowStats(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                <BarChart3 className="h-3.5 w-3.5" />
                <span>Статистика</span>
              </button>
            </div>
          </div>
        </section>

        {/* Profile Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1 w-fit max-w-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Works Showcase */}
        <div className="space-y-9">
          {(activeTab === 'all' || activeTab === 'poem') && myPoems.length > 0 && (
            <HorizontalCarousel
              title="Вірші"
              subtitle={`${myPoems.length} творів`}
              actionLabel="Усі"
              onActionClick={() => setActiveTab('poem')}
            >
              {myPoems.map((poem) => (
                <PoemCard key={poem.id} item={poem} onSelect={onSelectWork} />
              ))}
            </HorizontalCarousel>
          )}

          {(activeTab === 'all' || activeTab === 'article') && myArticles.length > 0 && (
            <HorizontalCarousel
              title="Статті"
              subtitle={`${myArticles.length} публікацій`}
              actionLabel="Усі"
              onActionClick={() => setActiveTab('article')}
            >
              {myArticles.map((article) => (
                <ArticleCard key={article.id} item={article} onSelect={onSelectWork} />
              ))}
            </HorizontalCarousel>
          )}

          {(activeTab === 'all' || activeTab === 'book') && myBooks.length > 0 && (
            <HorizontalCarousel
              title="Книги"
              subtitle={`${myBooks.length} видань`}
              actionLabel="Усі"
              onActionClick={() => setActiveTab('book')}
            >
              {myBooks.map((book) => (
                <BookCard key={book.id} item={book} onSelect={onSelectWork} />
              ))}
            </HorizontalCarousel>
          )}

          {activeTab === 'draft' && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">Чернетки</h2>
              {myDrafts.length === 0 ? (
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 text-center text-sm text-[var(--text-secondary)]">
                  У вас поки немає збережених чернеток.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {myDrafts.map((draft) => (
                    <div
                      key={draft.id}
                      className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-[var(--tag-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--tag-text)]">
                            {draft.kind === 'poem'
                              ? 'Вірш · Чернетка'
                              : draft.kind === 'article'
                                ? 'Стаття · Чернетка'
                                : 'Книга · Чернетка'}
                          </span>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {draft.visibility || 'Приватна чернетка'}
                          </span>
                        </div>
                        <h3 className="mt-3 font-serif-display text-xl font-semibold text-[var(--text-primary)]">
                          {draft.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                          {draft.body}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex justify-end">
                        <button
                          type="button"
                          onClick={() => onEditDraft(draft)}
                          className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                        >
                          Продовжити редагування
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Редагувати профіль
              </h2>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="rounded-lg p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                  Ім’я та прізвище
                </label>
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                  Місто
                </label>
                <input
                  type="text"
                  value={draftCity}
                  onChange={(e) => setDraftCity(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                  Про себе
                </label>
                <textarea
                  rows={3}
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl border border-[var(--border-hairline)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  Зберегти
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Statistics Modal */}
      {showStats && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Статистика читань
              </h2>
              <button
                type="button"
                onClick={() => setShowStats(false)}
                className="rounded-lg p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="text-xs text-[var(--text-secondary)]">Уподобання творів</div>
                <div className="mt-1 text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
                  {totalLikes}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="text-xs text-[var(--text-secondary)]">Прочитань за місяць</div>
                <div className="mt-1 text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
                  4 820
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="text-xs text-[var(--text-secondary)]">Збережень у закладки</div>
                <div className="mt-1 text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
                  318
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="text-xs text-[var(--text-secondary)]">Середній час читання</div>
                <div className="mt-1 text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
                  4 хв 12 с
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowStats(false)}
                className="rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                Закрити
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
