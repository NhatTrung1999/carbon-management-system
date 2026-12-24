import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Breadcrumb from './Breadcrumb';
import { BreadcrumbData } from '../../types/breadcrumb';
import { BREADCRUMB } from '../../utils/constants';

type Props = {
  /** Name of the page in the breadcrumb (already translated). */
  name: string;
  /** Page title (already translated); the name unless given. */
  title?: string;
  titleClassName?: string;
  /** Content of the glass panel. */
  children: ReactNode;
};

/** Shell of the pages with a side menu: breadcrumb, title and the glass panel. */
const PageLayout = ({
  name,
  title = name,
  titleClassName,
  children,
}: Props) => {
  const { t, i18n } = useTranslation();

  return (
    // Beside the side menu the page fills the window and the tables scroll inside
    // it; on small screens the page itself scrolls.
    <div className="lake flex min-w-0 flex-col px-2 text-white sm:px-4 menu:h-full menu:min-h-[567px] menu:pl-3.5">
      <div className="shrink-0 px-1.5 pb-3.5 menu:px-6">
        <Breadcrumb items={BreadcrumbData(t(BREADCRUMB), name)} />
        {/* Burmese has marks above and below the letters: its lines need more room. */}
        <h1
          className={`text-[clamp(20px,1.65vw,30px)] font-bold tracking-[-0.012em] text-balance [text-shadow:0_1px_12px_rgba(6,27,25,0.6)] ${i18n.language === 'mm' ? 'leading-[1.65]' : 'leading-tight'} ${titleClassName ?? ''}`}
        >
          {title}
        </h1>
      </div>

      <section className="relative flex min-w-0 flex-col rounded-[22px] shadow-[0_24px_60px_rgba(2,13,10,0.4)] menu:min-h-0 menu:flex-1">
        {/* GLASS: a layer of its own, otherwise the import window could not cover the whole page */}
        <span className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(620px_250px_at_calc(100%_-_var(--sun)_+_16px)_0,rgba(255,214,150,0.2),transparent),linear-gradient(rgba(10,46,42,0.8),rgba(6,27,25,0.9)_260px)] backdrop-blur-[28px]" />

        <span className="light-rim z-11 bg-[radial-gradient(460px_130px_at_calc(100%_-_var(--sun)_+_16px)_0,rgba(255,232,186,1),transparent),linear-gradient(rgba(255,255,255,0.24),rgba(255,255,255,0.08))]" />

        {children}
      </section>
    </div>
  );
};

export default PageLayout;
