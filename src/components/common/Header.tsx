import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Globe, LogOut, Menu, UserRound, X } from 'lucide-react';

import Button from './Button';
import Select from './Select';
import LogoImage from '../../assets/images/logo.png';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { logout } from '../../features/authSlice';
import { useClickOutside } from '../../hooks/useClickOutside';
import { LANGUAGES } from '../../utils/constants';

// Flat look of the shared Select / Button on the glass bar. "!" wins over their own classes.
const BAR_CONTROL =
  'h-[46px] rounded-[14px]! bg-transparent! font-semibold! text-white! backdrop-blur-none! not-aria-expanded:border-transparent! focus-visible:ring-2 focus-visible:ring-emerald-300/60!';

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

  const [isShow, setIsShow] = useState(false);

  const userRef = useRef<HTMLDivElement>(null);

  useClickOutside([userRef], () => setIsShow(false));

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
      {/* GLASS: a layer of its own, otherwise the user menu could not blur the page behind it */}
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
      <div className="flex min-w-0 items-center gap-2 max-[380px]:gap-1">
        {/* LANGUAGE */}
        <div className="relative min-w-0">
          <Select
            label={t('main.language')}
            classNameLabel="sr-only"
            name="language"
            options={LANGUAGES}
            value={i18n.resolvedLanguage}
            onChange={(e) => handleChangeLanguage(e.target.value)}
            customClassNameSelect={`${BAR_CONTROL} pl-[38px] pr-2.5 hover:bg-white/9! max-[380px]:pl-8 max-[380px]:pr-1.5 sm:pl-[42px] sm:pr-3.5 [&>span]:truncate ${onToggleMenu ? 'max-[359px]:[&>span]:sr-only' : ''}`}
            customClassNameDropdown="min-w-[200px] bg-popup"
          />
          <Globe
            size={18}
            strokeWidth={1.9}
            className="pointer-events-none absolute left-3.5 top-3.5 text-emerald-200 max-[380px]:left-2"
          />
        </div>

        <span className="h-[26px] w-px shrink-0 bg-white/20" />

        {/* USER */}
        <div className="relative shrink-0" ref={userRef}>
          <Button
            variant="secondary"
            onClick={() => setIsShow(!isShow)}
            className={`${BAR_CONTROL} w-[50px] p-0! hover:bg-white/9! sm:w-auto sm:pl-2.5! sm:pr-4!`}
            label={
              <span className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-linear-160 from-emerald-500 to-emerald-700 inset-ring inset-ring-white/28">
                  <UserRound size={17} strokeWidth={2.2} />
                </span>
                {/* Phones show the avatar alone; the name stays for screen readers. */}
                <span className="max-w-[130px] truncate max-sm:sr-only">
                  {user?.Name}
                </span>
              </span>
            }
          />

          {/* USER MENU */}
          <div
            className={`absolute right-0 top-[calc(100%+6px)] w-[220px] overflow-hidden rounded-xl border border-white/12 bg-popup shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-[40px] transition-[opacity,translate,visibility] duration-200 ${
              isShow ? '' : 'invisible -translate-y-1 opacity-0'
            }`}
          >
            <div className="border-b border-white/10 px-4 py-3.5">
              <p className="truncate text-sm font-semibold">{user?.Name}</p>
              <p className="mt-0.5 truncate text-xs text-white/76">
                {user?.Email}
              </p>
            </div>

            <div className="p-1.5">
              <Button
                variant="secondary"
                onClick={handleLogout}
                className={`${BAR_CONTROL} w-full justify-start! px-3! hover:bg-red-500/20!`}
                label={
                  <span className="flex items-center gap-3">
                    <LogOut size={18} />
                    {t('main.logout')}
                  </span>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
