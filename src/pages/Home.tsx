import { useNavigate } from 'react-router';
import { Trans, useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import Header from '../components/common/Header';
import { LoadingIntro } from '../components/common/Loading';
import backgroundHome from '../assets/images/background-home.webp';

// The entrance animations wait until the loading intro is gone.
const INTRO_MS = 1500;
const AFTER_INTRO = { transitionDelay: `${INTRO_MS}ms` };
const RISE =
  'transition-[opacity,translate] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none starting:translate-y-[18px] starting:opacity-0';

const Home = () => {
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const onDashboardPage = () => {
    navigate('/dashboard');
  };

  // Burmese has marks above and below its letters, so the title needs taller lines.
  const isBurmese = i18n.language === 'mm';

  return (
    // The document never scrolls (see index.css), so small screens scroll this box.
    <div className="h-dvh overflow-y-auto bg-[#081c1b] text-white scrollbar-thin-emerald">
      <LoadingIntro duration={INTRO_MS} />

      <div className="relative isolate flex min-h-full flex-col overflow-hidden">
        {/* BACKGROUND */}
        <img
          src={backgroundHome}
          alt=""
          style={AFTER_INTRO}
          className="absolute left-0 top-0 -z-20 h-[122%] min-h-[800px] w-full object-cover object-bottom transition-[scale] duration-2600 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:h-full starting:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(860px_250px_at_50%_310px,rgba(8,28,27,0.46),transparent)]" />

        {/* HEADER */}
        <div style={AFTER_INTRO} className={`relative z-10 ${RISE}`}>
          <Header className="mx-[clamp(14px,5vw,96px)] [--glow:38%_90px_at_50%_100%] sm:mt-[clamp(12px,2.2vh,20px)]" />
        </div>

        {/* HERO */}
        <main
          style={AFTER_INTRO}
          className={`flex flex-1 flex-col items-center px-6 pb-6 pt-[clamp(30px,7.2vh,76px)] text-center ${RISE}`}
        >
          <h1
            className={`text-[clamp(min(48px,13vw),min(7.3vw,13vh),124px)] font-bold tracking-[-0.035em] text-emerald-200 ${isBurmese ? 'leading-[1.65]' : 'leading-[1.02]'}`}
          >
            {t('main.carbon_management')}
            <span className="mt-[22px] flex items-center justify-center gap-5 text-xl font-semibold uppercase leading-none tracking-[0.34em] text-white">
              <span className="h-px basis-60 bg-linear-to-r from-[#ffe2ab]/0 via-[#ffe2ab]/90 via-40% to-white/75" />
              <span className="-mr-[0.34em] shrink-0 whitespace-nowrap">
                {t('main.website')}
              </span>
              <span className="h-px basis-60 bg-linear-to-r from-white/75 via-[#ffe2ab]/90 via-60% to-[#ffe2ab]/0" />
            </span>
          </h1>

          <p className="mt-7 max-w-[800px] text-balance text-lg font-medium leading-[1.75] text-white/86">
            <Trans
              i18nKey="main.app_description"
              components={{
                hl: (
                  <strong className="whitespace-nowrap font-bold text-white" />
                ),
                cms: <strong className="font-bold text-emerald-200" />,
              }}
            />
          </p>

          <div className="mt-[34px] grid rounded-[14px] bg-emerald-700 shadow-[0_16px_44px_rgba(0,188,125,0.36)]">
            <Button
              onClick={onDashboardPage}
              className="group min-h-[58px] rounded-[14px]! pl-[22px]! pr-[23px]! text-base! font-semibold! text-white! sm:pl-[30px]! sm:text-[17px]!"
              label={
                <span className="flex items-center gap-[9px] text-balance sm:gap-[19px]">
                  {t('main.go_to_dashboard')}
                  <ArrowRight
                    size={22}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              }
            />
          </div>
        </main>

        {/* FOOTER */}
        <footer className="bg-linear-to-b from-[#051a19]/0 to-[#051a19]/82 to-72% px-6 pb-5 pt-11 text-center text-xs font-medium leading-[1.4] text-white/86">
          {t('main.carbon_management_website')} © {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
};

export default Home;
