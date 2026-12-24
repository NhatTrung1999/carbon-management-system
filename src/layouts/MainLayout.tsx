import { Outlet } from 'react-router';
import Header from '../components/common/Header';
import { LoadingIntro } from '../components/common/Loading';
import Sidebar from '../components/common/Sidebar';
import { Suspense, useRef, useState } from 'react';
import { holdTableWidths } from '../utils/holdTableWidths';
import backgroundDashboard from '../assets/images/background-dashboard.webp';

/** Until the side menu stands still: its 300 ms, and a frame more. */
const SIDEBAR_MOVE_MS = 320;
/** Left edge of the page beside the collapsed menu: its margin and width. */
const PAGE_LEFT_COLLAPSED = 16 + 72;

const MainLayout = () => {
  // Narrow windows start with the small side menu, so it does not squeeze the page.
  const [isCollapsed, setIsCollapsed] = useState(
    () => window.innerWidth < 1180,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pageRef = useRef<HTMLElement>(null);
  const endMoveRef = useRef<() => void>(undefined);

  const toggleCollapse = () => {
    endMoveRef.current?.();
    setIsCollapsed(!isCollapsed);

    const page = pageRef.current;
    if (!page || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const release = holdTableWidths(
      page,
      page.getBoundingClientRect().left - PAGE_LEFT_COLLAPSED,
    );
    const timer = setTimeout(release, SIDEBAR_MOVE_MS);
    endMoveRef.current = () => {
      clearTimeout(timer);
      release();
    };
  };

  return (
    // --sun: distance of the sun in the picture from the right edge. The light on
    // the header and on the panel of a page follows it.
    <div className="relative isolate flex h-dvh flex-col overflow-hidden bg-[#081f1d] [--sun:104px] min-[1701px]:[--sun:max(172px,8.96vw)]">
      <LoadingIntro duration={3000} />

      {/* BACKGROUND */}
      <img
        src={backgroundDashboard}
        alt=""
        className="absolute top-0 right-[min(0px,var(--sun)_-_172px)] -z-10 h-[460px] w-[max(100%,1920px)] max-w-none object-cover object-[100%_37%] opacity-55 menu:opacity-100"
      />

      <Header
        className="z-30 mx-3 [--glow:300px_60px_at_calc(100%_-_var(--sun)_+_16px)_100%] sm:mx-4"
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
      />

      <div className="relative flex min-h-0 flex-1">
        <Sidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={toggleCollapse}
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
        />

        {/* The pages bring their own side padding (px-2, from sm on px-4). */}
        <main
          ref={pageRef}
          className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-1 pt-[17px] pb-4 scrollbar-thin-emerald sm:px-0"
        >
          {/* Header and sidebar stay visible while the page chunk loads. */}
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <span className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
