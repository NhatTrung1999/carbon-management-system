import { useState, type ReactNode } from 'react';
import PageLayout from '../common/PageLayout';

export type CategoryTab = { label: string; render: () => ReactNode };

type Props = {
  /** Short category name, shown in the breadcrumb (already translated). */
  category: string;
  /** Page title (already translated). */
  title: string;
  titleClassName?: string;
  tabs: CategoryTab[];
};

/** Shell of the category pages: the glass panel starts with a row of tabs. */
const CategoryPageLayout = ({
  category,
  title,
  titleClassName,
  tabs,
}: Props) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <PageLayout name={category} title={title} titleClassName={titleClassName}>
      <div
        role="tablist"
        aria-label={category}
        className="relative flex shrink-0 overflow-x-auto border-b border-white/10 px-1 [scrollbar-width:none] menu:px-2"
      >
        {tabs.map(({ label }, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={activeTab === i}
            onClick={() => setActiveTab(i)}
            className="relative mx-1 h-[52px] shrink-0 cursor-pointer px-3 text-sm font-semibold whitespace-nowrap text-white/72 transition-colors duration-180 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t-[3px] hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300/70 aria-selected:font-bold aria-selected:text-white aria-selected:after:bg-emerald-300"
          >
            {label}
          </button>
        ))}
      </div>

      {/* The first tab fills the panel edge to edge. */}
      {activeTab === 0 ? (
        tabs[0].render()
      ) : (
        <div
          key={activeTab}
          className="relative flex min-w-0 flex-col p-4 sm:p-5 menu:min-h-0 menu:flex-1 menu:overflow-y-auto"
        >
          {tabs[activeTab].render()}
        </div>
      )}
    </PageLayout>
  );
};

export default CategoryPageLayout;
