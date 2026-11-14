import React, { useEffect, useState } from 'react';
import { ChatsView } from './components/ChatsView';
import { EditorView } from './components/EditorView';
import { HomeView } from './components/HomeView';
import { ProfileView } from './components/ProfileView';
import { ReaderModal } from './components/ReaderModal';
import { SearchView } from './components/SearchView';
import { Sidebar } from './components/Sidebar';
import { ThemeCustomizerModal } from './components/ThemeCustomizerModal';
import {
  INITIAL_AUTHORS,
  INITIAL_CHATS,
  INITIAL_USER_PROFILE,
  INITIAL_WORKS,
} from './data/literaryCatalog';
import { resolveThemeVariables } from './data/themePresets';
import {
  Author,
  ChatThread,
  NavTab,
  ThemeCustomization,
  ThemeMode,
  UserProfile,
  WorkItem,
  WorkKind,
} from './types';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('chornylo-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [customization, setCustomization] = useState<ThemeCustomization>(() => {
    try {
      const saved = localStorage.getItem('chornylo-palette');
      if (saved) {
        return JSON.parse(saved) as ThemeCustomization;
      }
    } catch {
      // ignore invalid saved state
    }
    return { paletteId: 'lavender' };
  });

  const [customizerOpen, setCustomizerOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [authors, setAuthors] = useState<Author[]>(INITIAL_AUTHORS);
  const [works, setWorks] = useState<WorkItem[]>(INITIAL_WORKS);
  const [chats, setChats] = useState<ChatThread[]>(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState<string>(INITIAL_CHATS[0].id);

  const [searchQuery, setSearchQuery] = useState('');
  const [readingWork, setReadingWork] = useState<WorkItem | null>(null);
  const [editorInitialKind, setEditorInitialKind] = useState<WorkKind>('poem');
  const [editingDraft, setEditingDraft] = useState<WorkItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');

    const vars = resolveThemeVariables(customization, theme);
    root.style.setProperty('--bg-canvas', vars.bgCanvas);
    root.style.setProperty('--bg-card', vars.bgCard);
    root.style.setProperty('--bg-subtle', vars.bgSubtle);
    root.style.setProperty('--border-hairline', vars.borderHairline);
    root.style.setProperty('--text-primary', vars.textPrimary);
    root.style.setProperty('--text-secondary', vars.textSecondary);
    root.style.setProperty('--accent', vars.accent);
    root.style.setProperty('--accent-hover', vars.accentHover);
    root.style.setProperty('--accent-fg', vars.accentFg);
    root.style.setProperty('--tag-bg', vars.tagBg);
    root.style.setProperty('--tag-text', vars.tagText);

    try {
      localStorage.setItem('chornylo-theme', theme);
      localStorage.setItem('chornylo-palette', JSON.stringify(customization));
    } catch {
      // ignore storage errors
    }
  }, [theme, customization]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const unreadChatsCount = chats.reduce((sum, t) => sum + (t.unreadCount > 0 ? 1 : 0), 0);

  const handleToggleFollow = (authorId: string) => {
    setAuthors((prev) =>
      prev.map((a) => (a.id === authorId ? { ...a, isFollowed: !a.isFollowed } : a)),
    );
  };

  const handleToggleLike = (workId: string) => {
    setWorks((prev) =>
      prev.map((w) => {
        if (w.id !== workId) return w;
        const liked = !w.isLiked;
        return {
          ...w,
          isLiked: liked,
          likes: liked ? w.likes + 1 : Math.max(0, w.likes - 1),
        };
      }),
    );
    setReadingWork((prev) => {
      if (!prev || prev.id !== workId) return prev;
      const liked = !prev.isLiked;
      return {
        ...prev,
        isLiked: liked,
        likes: liked ? prev.likes + 1 : Math.max(0, prev.likes - 1),
      };
    });
  };

  const handleToggleBookmark = (workId: string) => {
    setWorks((prev) =>
      prev.map((w) => (w.id === workId ? { ...w, isBookmarked: !w.isBookmarked } : w)),
    );
    setReadingWork((prev) =>
      prev && prev.id === workId ? { ...prev, isBookmarked: !prev.isBookmarked } : prev,
    );
  };

  const handleSelectThread = (threadId: string) => {
    setActiveChatId(threadId);
    setChats((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unreadCount: 0 } : t)),
    );
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const now = new Date();
    const timeLabel = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes(),
    ).padStart(2, '0')}`;

    setChats((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessagePreview: `Ти: ${text}`,
              lastTime: timeLabel,
              unreadCount: 0,
              isTyping: false,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text,
                  time: timeLabel,
                },
              ],
            }
          : t,
      ),
    );
  };

  const handleShareToChat = (work: WorkItem) => {
    const targetThreadId = activeChatId || chats[0].id;
    const now = new Date();
    const timeLabel = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes(),
    ).padStart(2, '0')}`;
    const kindText =
      work.kind === 'poem' ? 'Вірш' : work.kind === 'article' ? 'Стаття' : 'Книга';

    setChats((prev) =>
      prev.map((t) =>
        t.id === targetThreadId
          ? {
              ...t,
              lastMessagePreview: `Поділився твором «${work.title}»`,
              lastTime: timeLabel,
              unreadCount: 0,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text: `Ділюся твором «${work.title}»`,
                  time: timeLabel,
                  sharedWork: {
                    workId: work.id,
                    title: work.title,
                    subtitle: `${kindText} · ${work.authorName}`,
                    coverImage: work.coverImage,
                  },
                },
              ],
            }
          : t,
      ),
    );

    setReadingWork(null);
    setActiveTab('chats');
    showToast(`Твір «${work.title}» надіслано в чат`);
  };

  const handleCreateWork = (kind: WorkKind) => {
    setEditingDraft(null);
    setEditorInitialKind(kind);
    setActiveTab('editor');
  };

  const handleEditDraft = (draft: WorkItem) => {
    setEditingDraft(draft);
    setEditorInitialKind(draft.kind);
    setActiveTab('editor');
  };

  const handlePublishWork = (publishedItem: WorkItem) => {
    setWorks((prev) => {
      const exists = prev.some((w) => w.id === publishedItem.id);
      if (exists) {
        return prev.map((w) => (w.id === publishedItem.id ? publishedItem : w));
      }
      return [publishedItem, ...prev];
    });
    setUser((prev) => ({
      ...prev,
      worksCount: prev.worksCount + (editingDraft ? 0 : 1),
    }));
    setEditingDraft(null);
    setActiveTab('home');
    showToast(`Опубліковано: «${publishedItem.title}»`);
  };

  const handleSaveDraft = (draftItem: WorkItem) => {
    setWorks((prev) => {
      const exists = prev.some((w) => w.id === draftItem.id);
      if (exists) {
        return prev.map((w) => (w.id === draftItem.id ? draftItem : w));
      }
      return [draftItem, ...prev];
    });
    setEditingDraft(null);
    setActiveTab('profile');
    showToast('Чернетку збережено в профілі');
  };

  const handleOpenSharedWork = (workId: string) => {
    const found = works.find((w) => w.id === workId);
    if (found) {
      setReadingWork(found);
    }
  };

  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      {activeTab !== 'editor' && (
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'chats' && activeChatId) {
              handleSelectThread(activeChatId);
            }
          }}
          onCreateWork={handleCreateWork}
          unreadChatsCount={unreadChatsCount}
          user={user}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
          }
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />
      )}

      {activeTab === 'home' && (
        <HomeView
          works={works}
          authors={authors}
          user={user}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
          }
          onOpenCustomizer={() => setCustomizerOpen(true)}
          onToggleFollow={handleToggleFollow}
          onSelectWork={setReadingWork}
          onQuickSearch={(q) => {
            setSearchQuery(q);
            setActiveTab('search');
          }}
          onOpenProfile={() => setActiveTab('profile')}
        />
      )}

      {activeTab === 'search' && (
        <SearchView
          initialQuery={searchQuery}
          works={works}
          authors={authors}
          onToggleFollow={handleToggleFollow}
          onSelectWork={setReadingWork}
        />
      )}

      {activeTab === 'chats' && (
        <ChatsView
          threads={chats}
          activeThreadId={activeChatId}
          onSelectThread={handleSelectThread}
          onSendMessage={handleSendMessage}
          onOpenSharedWork={handleOpenSharedWork}
          works={works}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileView
          user={user}
          works={works}
          onUpdateProfile={(updates) => {
            setUser((prev) => ({ ...prev, ...updates }));
            showToast('Профіль оновлено');
          }}
          onSelectWork={setReadingWork}
          onEditDraft={handleEditDraft}
        />
      )}

      {activeTab === 'editor' && (
        <EditorView
          initialKind={editorInitialKind}
          editingDraft={editingDraft}
          user={user}
          onClose={() => {
            setEditingDraft(null);
            setActiveTab('home');
          }}
          onPublish={handlePublishWork}
          onSaveDraft={handleSaveDraft}
        />
      )}

      <ReaderModal
        work={readingWork}
        onClose={() => setReadingWork(null)}
        onToggleLike={handleToggleLike}
        onToggleBookmark={handleToggleBookmark}
        onShareToChat={handleShareToChat}
      />

      <ThemeCustomizerModal
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        theme={theme}
        onChangeTheme={setTheme}
        customization={customization}
        onChangeCustomization={setCustomization}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-5 z-50 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
