import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Breadcrumb from '../../../components/common/Breadcrumb';
import { BreadcrumbData } from '../../../types/breadcrumb';
import { BREADCRUMB } from '../../../utils/constants';
import Cat1AndCat4 from './Cat1AndCat4';
import PortCode from './PortCode';
import Logging from './Logging';
import TaxFreeZoneAddress from './TaxFreeZoneAddress';
import VerificationReport from './VerificationReport';
import StyleAutoFill from './StyleAutoFill';

const TABS = [
  { label: 'cat1andcat4.cat_1_4', Content: Cat1AndCat4 },
  { label: 'cat1andcat4.port_code', Content: PortCode },
  { label: 'cat1andcat4.logging', Content: Logging },
  { label: 'tabs.tax_free_zone_address', Content: TaxFreeZoneAddress },
  { label: 'tabs.verification_report', Content: VerificationReport },
  { label: 'tabs.style_auto_fill', Content: StyleAutoFill },
];

const CategoryOneAndCategoryFour = () => {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);

  const category = t('cat1andcat4.cat_1_4');
  const { Content } = TABS[activeTab];

  return (
    // Beside the side menu the page fills the window and the tables scroll inside
    // it; on small screens the page itself scrolls.
    <div className="lake flex min-w-0 flex-col px-2 text-white sm:px-4 menu:h-full menu:min-h-[567px] menu:pl-3.5">
      <div className="shrink-0 px-1.5 pb-3.5 menu:px-6">
        <Breadcrumb items={BreadcrumbData(t(BREADCRUMB), category)} />
        {/* Burmese has marks above and below the letters: its lines need more room. */}
        <h1
          className={`text-[clamp(20px,1.65vw,30px)] font-bold tracking-[-0.012em] text-balance [text-shadow:0_1px_12px_rgba(6,27,25,0.6)] ${i18n.language === 'mm' ? 'leading-[1.65]' : 'leading-tight'}`}
        >
          {t('cat1andcat4.purchase_and_upstream')}
        </h1>
      </div>

      <section className="relative flex min-w-0 flex-col rounded-[22px] shadow-[0_24px_60px_rgba(2,13,10,0.4)] menu:min-h-0 menu:flex-1">
        {/* GLASS: a layer of its own, otherwise the import window could not cover the whole page */}
        <span className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(620px_250px_at_calc(100%_-_var(--sun)_+_16px)_0,rgba(255,214,150,0.2),transparent),linear-gradient(rgba(10,46,42,0.8),rgba(6,27,25,0.9)_260px)] backdrop-blur-[28px]" />

        <span className="light-rim z-11 bg-[radial-gradient(460px_130px_at_calc(100%_-_var(--sun)_+_16px)_0,rgba(255,232,186,1),transparent),linear-gradient(rgba(255,255,255,0.24),rgba(255,255,255,0.08))]" />

        <div
          role="tablist"
          aria-label={category}
          className="relative flex shrink-0 overflow-x-auto border-b border-white/10 px-1 [scrollbar-width:none] menu:px-2"
        >
          {TABS.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={activeTab === i}
              onClick={() => setActiveTab(i)}
              className="relative mx-1 h-[52px] shrink-0 cursor-pointer px-3 text-sm font-semibold whitespace-nowrap text-white/72 transition-colors duration-180 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t-[3px] hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300/70 aria-selected:font-bold aria-selected:text-white aria-selected:after:bg-emerald-300"
            >
              {t(label)}
            </button>
          ))}
        </div>

        {/* The first tab fills the panel edge to edge. */}
        {activeTab === 0 ? (
          <Content />
        ) : (
          <div className="relative flex min-w-0 flex-col p-4 sm:p-5 menu:min-h-0 menu:flex-1 menu:overflow-y-auto">
            <Content />
          </div>
        )}
      </section>
    </div>
  );
};

export default CategoryOneAndCategoryFour;
