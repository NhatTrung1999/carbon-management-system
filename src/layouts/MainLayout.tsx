import { Outlet } from 'react-router';
import Header from '../components/common/Header';
import { LoadingIntro } from '../components/common/Loading';
import Sidebar from '../components/common/Sidebar';
import { Suspense, useState } from 'react';
import backgroundDashboard from '../assets/images/background-dashboard.webp';

const MainLayout = () => {
  // Narrow windows start with the small side menu, so it does not squeeze the page.
  const [isCollapsed, setIsCollapsed] = useState(
    () => window.innerWidth < 1180,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    // --sun: distance of the sun in the picture from the right edge. The light on
    // the header and on the panel of a page follows it.
    <div className="group/shell relative isolate flex h-dvh flex-col overflow-hidden bg-[#081f1d] [--sun:104px] min-[1701px]:[--sun:max(172px,8.96vw)]">
      <LoadingIntro duration={3000} />

      {/* BACKGROUND. The light glass panels of pages without the "lake" look need a
          dark ground, so there the picture fades out below its horizon. */}
      <img
        src={backgroundDashboard}
        alt=""
        className="absolute top-0 right-[min(0px,var(--sun)_-_172px)] -z-10 h-[460px] w-[max(100%,1920px)] max-w-none object-cover object-[100%_37%] opacity-55 group-not-has-[.lake]/shell:[mask-image:linear-gradient(#000_165px,transparent_230px)] menu:opacity-100"
      />

      <Header
        className="z-30 mx-3 [--glow:300px_60px_at_calc(100%_-_var(--sun)_+_16px)_100%] sm:mx-4"
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
      />

      <div className="relative flex min-h-0 flex-1">
        <Sidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
        />

        {/* The pages bring their own side padding (px-2, from sm on px-4). */}
        <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-1 pt-[17px] pb-4 scrollbar-thin-emerald sm:px-0">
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
