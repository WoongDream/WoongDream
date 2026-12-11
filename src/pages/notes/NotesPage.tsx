import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import NotesLayout, {
  findPage,
  findTopic,
  NoteArticle,
  NotesHome,
  notesTree,
} from '@/features/notes';
import NotFoundPage from '@/pages/not-found';

const SIDEBAR_KEY = 'notes:sidebar-collapsed';

const readCollapsed = () => {
  try {
    return localStorage.getItem(SIDEBAR_KEY) === '1';
  } catch {
    // localStorage 접근 불가(프라이빗 모드 등) — 펼친 상태로 시작
    return false;
  }
};

// /notes · /notes/:topicSlug · /notes/:topicSlug/:pageSlug
const NotesPage = memo(() => {
  const { topicSlug, pageSlug } = useParams();
  const { pathname, hash } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(readCollapsed);
  const mainRef = useRef<HTMLElement | null>(null);

  const topic = topicSlug ? findTopic(notesTree, topicSlug) : undefined;
  const page = topic && pageSlug ? findPage(topic, pageSlug) : undefined;
  const notFound = (topicSlug != null && !topic) || (pageSlug != null && !page);

  // 경로가 바뀌면 맨 위로, #앵커가 있으면 그 제목으로 스크롤
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView?.();
    } else if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [pathname, hash]);

  useEffect(() => {
    const previous = document.title;
    document.title = [page?.title, topic?.title, 'Notes', 'WoongDream'].filter(Boolean).join(' · ');
    return () => {
      document.title = previous;
    };
  }, [topic, page]);

  const handleToggleDrawer = useCallback(() => setDrawerOpen((prev) => !prev), []);
  const handleToggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_KEY, next ? '1' : '0');
      } catch {
        // 저장 실패는 무시 — 이번 방문 동안만 유지
      }
      return next;
    });
  }, []);
  const handleCloseDrawer = useCallback(() => setDrawerOpen(false), []);
  const setMainRef = useCallback((el: HTMLElement | null) => {
    mainRef.current = el;
  }, []);

  if (notFound) {
    return <NotFoundPage />;
  }

  return (
    <NotesLayout
      tree={notesTree}
      topic={topic}
      page={page}
      drawerOpen={drawerOpen}
      sidebarCollapsed={sidebarCollapsed}
      onToggleSidebar={handleToggleSidebar}
      onToggleDrawer={handleToggleDrawer}
      onCloseDrawer={handleCloseDrawer}
      setMainRef={setMainRef}
    >
      {topic ? (
        <NoteArticle key={pathname} topic={topic} page={page} />
      ) : (
        <NotesHome tree={notesTree} />
      )}
    </NotesLayout>
  );
});

NotesPage.displayName = 'NotesPage';
export default NotesPage;
