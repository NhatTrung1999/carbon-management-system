import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  Check,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  UserRound,
  X,
} from 'lucide-react';

import HeaderMenu from './HeaderMenu';
import LogoImage from '../../assets/images/logo.png';
import backgroundHome from '../../assets/images/background-home.webp';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { logout } from '../../features/authSlice';
import { LANGUAGES } from '../../utils/constants';

const AVATAR =
  'grid shrink-0 place-items-center rounded-full bg-linear-160 from-emerald-500 to-emerald-700';

/** A line in one of the two menus. */
const MENU_ITEM =
  'flex h-11 w-full cursor-pointer items-center rounded-[13px] text-[15px] whitespace-nowrap transition-colors duration-160 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300/80';

type Props = {
  /** Margins of the bar and --glow, the place of the light on its lower edge. */
  className: string;
  isMenuOpen?: boolean;
  /** Pages with a side menu: opens and closes it on small screens. */
  onToggleMenu?: () => void;
};

/** Glass bar at the top of the home page and of all dashboard pages. */
const Header = ({ className, isMenuOpen, onToggleMenu }: Props) => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { user } = useAppSelector((state) => state.auth);

  const { t, i18n } = useTranslation();

  const [openMenu, setOpenMenu] = useState<'language' | 'user' | null>(null);

  const language = LANGUAGES.find((l) => l.value === i18n.resolvedLanguage);

  const handleChangeLanguage = (value: string) => {
    i18n.changeLanguage(value);

    localStorage.setItem('lang', value);
  };

  const handleLogout = () => {
    dispatch(logout());

    navigate('/login');
  };

  return (
    <header
      className={`relative isolate mt-3 flex h-[60px] shrink-0 items-center justify-between gap-2 rounded-[20px] pr-[7px] text-white shadow-[0_18px_50px_rgba(2,13,10,0.34)] sm:h-[68px] sm:rounded-[22px] sm:pr-[11px] ${onToggleMenu ? 'pl-2 sm:pl-[11px] menu:pl-[26px]' : 'pl-4 sm:pl-[26px]'} ${className}`}
    >
      {/* GLASS: a layer of its own, otherwise the menus could not blur the page behind it */}
      <span className="absolute inset-0 -z-10 rounded-[inherit] bg-[linear-gradient(rgba(18,66,59,0.5),rgba(6,30,28,0.62))] backdrop-blur-[28px]" />

      <span className="light-rim bg-[radial-gradient(var(--glow),rgba(255,232,186,0.95),transparent),linear-gradient(rgba(255,255,255,0.26),rgba(255,255,255,0.09))]" />

      {/* The logo gets the room that the language name leaves, up to its full size. */}
      <div className="flex flex-1 items-center gap-1 sm:gap-2">
        {/* SIDE MENU */}
        {onToggleMenu && (
          <button
            type="button"
            aria-label={t('main.menu')}
            aria-expanded={isMenuOpen}
            onClick={onToggleMenu}
            className="grid h-[46px] w-11 shrink-0 cursor-pointer place-items-center rounded-[14px] transition-colors hover:bg-white/9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 menu:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}

        {/* LOGO */}
        <Link to="/" className="min-w-[68px]">
          <img
            src={LogoImage}
            alt="Lai Yih Group"
            className={`sm:w-[136px] ${onToggleMenu ? 'w-[clamp(72px,24vw,104px)]' : 'w-[clamp(84px,26.7vw,104px)]'}`}
          />
        </Link>
      </div>

      {/* Phones up to 380px get tighter spacing, so the language name still fits. Next to
          a menu button there is no room for the name on phones below 360px. */}
      <div className="flex h-full min-w-0 items-center gap-2 max-[380px]:gap-1">
        {/* LANGUAGE: its menu is centred below the button, on phones it ends with the bar. */}
        <HeaderMenu
          label={t('main.language')}
          buttonLabel={`${t('main.language')}: ${language?.name}`}
          isOpen={openMenu === 'language'}
          onOpenChange={(isOpen) => setOpenMenu(isOpen ? 'language' : null)}
          className="flex h-full min-w-0 items-center sm:relative"
          buttonClassName="min-w-0 gap-1.5 pl-3.5 pr-2.5 max-[380px]:px-1.5 sm:gap-2.5 sm:pr-3.5"
          menuClassName="right-0 w-[254px] sm:right-auto sm:left-1/2 sm:max-w-none sm:-translate-x-1/2"
          button={
            <>
              <Globe
                size={18}
                strokeWidth={1.9}
                className="shrink-0 text-emerald-200"
              />
              <span
                className={`truncate ${onToggleMenu ? 'max-[359px]:sr-only' : ''}`}
              >
                {language?.name}
              </span>
              <ChevronDown
                size={18}
                strokeWidth={2.6}
                className={`shrink-0 transition-[rotate] duration-200 motion-reduce:transition-none ${openMenu === 'language' ? 'rotate-180' : ''}`}
              />
            </>
          }
        >
          <div className="space-y-0.5 p-2">
            {LANGUAGES.map(({ name, value, code, mark }) => {
              const isCurrent = value === language?.value;
              return (
                <button
                  key={value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isCurrent}
                  tabIndex={-1}
                  lang={code}
                  onClick={() => handleChangeLanguage(value)}
                  className={`${MENU_ITEM} gap-3 pl-[7px] pr-[13px] ${
                    isCurrent
                      ? 'bg-emerald-300/10 font-bold text-white'
                      : 'font-semibold text-white/88 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center rounded-[10px] text-[13px] leading-none font-bold ${
                      isCurrent
                        ? 'bg-emerald-200 text-[#06302a]'
                        : 'bg-white/9 text-emerald-200'
                    }`}
                  >
                    {mark}
                  </span>
                  {name}
                  {isCurrent && (
                    <Check
                      size={16}
                      strokeWidth={2.7}
                      className="ml-auto shrink-0 text-emerald-200"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </HeaderMenu>

        <span className="h-[26px] w-px shrink-0 bg-white/20" />

        {/* USER: the menu ends with the bar. */}
        <HeaderMenu
          label={user?.Name ?? ''}
          isOpen={openMenu === 'user'}
          onOpenChange={(isOpen) => setOpenMenu(isOpen ? 'user' : null)}
          className="shrink-0"
          buttonClassName="w-[50px] justify-center gap-3 sm:w-auto sm:pl-[5px] sm:pr-4"
          menuClassName="right-0 w-[280px]"
          button={
            <>
              <span
                className={`${AVATAR} size-9 inset-ring inset-ring-white/28`}
              >
                <UserRound size={17} strokeWidth={2.2} />
              </span>
              {/* Phones show the avatar alone; the name stays for screen readers. */}
              <span className="max-w-[130px] truncate max-sm:sr-only">
                {user?.Name}
              </span>
            </>
          }
        >
          <div className="relative h-[100px] overflow-hidden mask-[linear-gradient(#000_58%,transparent)]">
            <img
              src={backgroundHome}
              alt=""
              fetchPriority="low"
              className="absolute -top-40 left-1/2 w-[624px] max-w-none -translate-x-1/2"
            />
          </div>

          <div className="relative -mt-10 flex flex-col items-center px-3 pb-3.5 text-center">
            <span
              className={`${AVATAR} mb-[9px] size-[58px] shadow-[0_0_0_4px_#0e3a35,0_0_0_5.5px_rgba(255,232,186,0.8)]`}
            >
              <UserRound size={24} strokeWidth={2.2} />
            </span>
            <p className="line-clamp-2 leading-[1.4] font-bold wrap-anywhere">
              {user?.Name}
            </p>
            <p className="line-clamp-2 text-[13.5px] leading-normal font-medium wrap-anywhere text-white/74">
              {user?.Email}
            </p>
          </div>

          <div className="px-3 pb-3">
            <button
              type="button"
              role="menuitem"
              tabIndex={-1}
              onClick={handleLogout}
              className={`${MENU_ITEM} group justify-center gap-2.5 font-semibold text-white/88 inset-ring inset-ring-white/18 hover:bg-[#ff9682]/15 hover:text-[#ffc7bb] hover:inset-ring-[#ffb3a3]/50`}
            >
              <LogOut
                size={17}
                strokeWidth={2}
                className="text-white/70 transition-colors duration-160 group-hover:text-[#ffb3a3]"
              />
              {t('main.logout')}
            </button>
          </div>
        </HeaderMenu>
      </div>
    </header>
  );
};

export default Header;
