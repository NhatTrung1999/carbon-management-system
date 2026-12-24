import { Link, useLocation } from 'react-router';
import { Fragment, useMemo } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useAppSelector } from '../../app/hooks';
import { useTranslation } from 'react-i18next';
import { MENU_SIDEBAR } from '../../utils/menu';
import { canAccessPath } from '../../utils/permissions';
import fern from '../../assets/images/fern.webp';

// Shared by the links and the collapse button.
const ROW =
  'flex shrink-0 items-center gap-[13px] rounded-[14px] text-sm font-semibold transition-colors duration-180 hover:bg-white/7 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300/70';

/**
 * Everything that changes when the menu collapses moves together. MainLayout waits
 * for it too (SIDEBAR_MOVE_MS).
 */
const MOVE = 'duration-300 motion-reduce:transition-none!';

/**
 * Text of a row. Its width is that of the open menu, also while the menu is narrower:
 * the row cuts it off, so the text never wraps onto more lines during the movement.
 */
const LABEL = `transition-opacity ${MOVE} menu:w-[183px] menu:shrink-0 menu:text-left`;

type Props = {
  /** Beside the page: icons only. */
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  /** Small screens: the menu is a panel below the header. */
  isOpen: boolean;
  onClose: () => void;
};

const Sidebar = ({ isCollapsed, onToggleCollapse, isOpen, onClose }: Props) => {
  const { user } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const { t } = useTranslation();

  const visibleMenu = useMemo(
    () =>
      MENU_SIDEBAR.map((group) => ({
        ...group,
        sidebarItem: group.sidebarItem.filter((item) =>
          canAccessPath(item.path, user),
        ),
      })).filter((group) => group.sidebarItem.length > 0),
    [user],
  );

  const toggleText = t(isCollapsed ? 'common.expand' : 'common.collapse');

  return (
    <>
      {/* Small screens: a tap outside closes the menu. */}
      {isOpen && (
        <div onClick={onClose} className="absolute inset-0 z-20 menu:hidden" />
      )}

      <nav
        aria-label={t('main.menu')}
        className={`absolute inset-x-3 top-2 z-20 max-h-[calc(100%-20px)] flex-col overflow-hidden rounded-[22px] bg-[#0c302c] text-white shadow-[0_24px_60px_rgba(2,13,10,0.34)] sm:inset-x-4 sm:top-1.5 menu:relative menu:inset-auto menu:mt-3.5 menu:mb-4 menu:ml-4 menu:flex menu:max-h-none menu:shrink-0 menu:bg-[linear-gradient(rgba(14,56,50,0.62),rgba(6,30,28,0.78))] menu:bg-transparent menu:backdrop-blur-[28px] menu:transition-[width] ${MOVE} ${isOpen ? 'flex' : 'hidden'} ${isCollapsed ? 'menu:w-[72px]' : 'menu:w-[260px]'}`}
      >
        <span className="light-rim bg-[linear-gradient(rgba(255,255,255,0.22),rgba(255,255,255,0.08))]" />

        {/* Only where there is room below the links. */}
        <img
          src={fern}
          alt=""
          className={`pointer-events-none absolute bottom-0 left-0 hidden w-[260px] max-w-none transition-opacity ${MOVE} menu:[@media(min-height:851px)]:block ${isCollapsed ? 'opacity-0' : 'opacity-62'}`}
        />

        <div className="relative flex min-h-0 flex-col gap-0.5 overflow-x-hidden overflow-y-auto px-3 pt-2 pb-3.5 scrollbar-thin-emerald menu:flex-1 menu:pb-2">
          {visibleMenu.map((group, groupIndex) => (
            <Fragment key={group.name}>
              {/* Collapsed: a thin line between the groups. The first one closes, with the gap below it. */}
              <p
                className={`relative shrink-0 overflow-hidden text-xs font-semibold whitespace-nowrap text-white/62 transition-[height,margin] ${MOVE} ${isCollapsed ? 'menu:h-[19px] menu:first:-mb-0.5 menu:first:h-0' : 'menu:h-9'}`}
              >
                <span
                  className={`block px-3.5 pt-3 pb-2 transition-opacity ${MOVE} ${isCollapsed ? 'menu:opacity-0' : ''}`}
                >
                  {t(group.name)}
                </span>
                {groupIndex > 0 && (
                  <span
                    className={`absolute inset-x-3.5 top-[9px] hidden h-px bg-white/16 transition-opacity menu:block ${MOVE} ${isCollapsed ? '' : 'opacity-0'}`}
                  />
                )}
              </p>

              {group.sidebarItem.map((item) => {
                const isActive = item.path === location.pathname;
                const label = t(item.text);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    title={label}
                    aria-current={isActive ? 'page' : undefined}
                    className={`${ROW} min-h-11 overflow-hidden py-[5px] pr-1.5 pl-3.5 leading-[1.25] ${isActive ? 'bg-emerald-300/16 font-bold text-white' : 'text-white/84'}`}
                  >
                    <item.icon
                      size={20}
                      strokeWidth={1.7}
                      className={`shrink-0 ${isActive ? 'text-emerald-200' : 'text-white/66'}`}
                    />
                    <span
                      className={`${LABEL} ${isCollapsed ? 'menu:opacity-0' : ''}`}
                    >
                      {label}
                    </span>
                  </Link>
                );
              })}
            </Fragment>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-expanded={!isCollapsed}
          aria-label={toggleText}
          title={toggleText}
          className={`${ROW} relative mx-3 mt-2 mb-3 hidden h-11 cursor-pointer overflow-hidden bg-[#061e1c]/50 px-3.5 whitespace-nowrap text-white/84 menu:flex`}
        >
          <ChevronLeft
            size={20}
            strokeWidth={1.7}
            className={`shrink-0 text-white/66 transition-transform ${MOVE} ${isCollapsed ? 'rotate-180' : ''}`}
          />
          <span className={`${LABEL} ${isCollapsed ? 'opacity-0' : ''}`}>
            {t('common.collapse')}
          </span>
        </button>
      </nav>
    </>
  );
};

export default Sidebar;
