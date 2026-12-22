import { Outlet } from 'react-router';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import { Suspense, useState } from 'react';
import backgroundDashboard from '../assets/images/background-dashboard.webp';

const MainLayout = () => {
  const [isOpenSideBar, setIsOpenSideBar] = useState(
    // Collapsed by default below xl (1280px) so the 300px sidebar does not squeeze the page.
    () => typeof window !== 'undefined' && window.innerWidth < 1280,
  );

  return (
    <div className="relative h-screen overflow-hidden">
      {/* ── Background layer ── */}
      <div className="fixed inset-0 -z-10">
        {/* Ảnh nền */}
        <img
          src={backgroundDashboard}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
        {/* Dark overlay giữ contrast cho glass */}
        <div className="absolute inset-0 bg-[#020d0a]/70" />
        {/* Gradient vignette — làm sâu các góc */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,13,10,0.6)_100%)]" />
      </div>

      {/* ── Orbs ambient — chuyển động nhẹ ── */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] animate-[drift_18s_ease-in-out_infinite] rounded-full bg-emerald-900/40 blur-[100px]" />
        <div className="absolute -bottom-32 right-0 h-[500px] w-[500px] animate-[drift_14s_ease-in-out_infinite_-6s] rounded-full bg-teal-900/35 blur-[100px]" />
        <div className="absolute left-1/3 top-1/2 h-[350px] w-[350px] animate-[drift_20s_ease-in-out_infinite_-11s] rounded-full bg-emerald-800/25 blur-[80px]" />
      </div>

      {/* ── App shell ── */}
      <Header
        isOpenSideBar={isOpenSideBar}
        setIsOpenSideBar={setIsOpenSideBar}
      />

      <div className="flex h-full min-h-0">
        <Sidebar
          isOpenSideBar={isOpenSideBar}
          setIsOpenSideBar={setIsOpenSideBar}
        />

        {/*
          pl sync với sidebar width (300px / 78px).
          Dùng cùng easing với sidebar để margin chạy khớp.
        */}
        <main
          style={{ transition: 'padding-left 320ms cubic-bezier(0.4,0,0.2,1)' }}
          className={`min-w-0 flex-1 overflow-y-auto overflow-x-hidden
            px-3 pt-[78px] pb-3 sm:px-4 sm:pt-[85px] md:pr-5
            ${isOpenSideBar ? 'md:pl-[78px]' : 'md:pl-[300px]'}`}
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

      {/* Keyframes cho orbs — inject qua style tag */}
      <style>{`
        @keyframes drift {
          0%,100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(30px,-40px) scale(1.05); }
          66%      { transform: translate(-20px,25px) scale(0.97); }
        }
      `}</style>
    </div>
  );
};

export default MainLayout;
