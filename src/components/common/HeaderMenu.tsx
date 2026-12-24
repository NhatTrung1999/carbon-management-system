import { useEffect, useId, useRef } from 'react';
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { useClickOutside } from '../../hooks/useClickOutside';

type Props = {
  /** Name of the menu for screen readers. */
  label: string;
  /** Name of the button, where its content alone does not tell what it opens. */
  buttonLabel?: string;
  button: ReactNode;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  className?: string;
  buttonClassName: string;
  menuClassName: string;
  /** The items need role="menuitem" or "menuitemradio" and tabIndex={-1}. */
  children: ReactNode;
};

/**
 * Button in the header with a menu below the bar. Choosing an item, Esc, Tab and
 * a click outside close the menu; the arrow keys, Home and End move through it.
 */
const HeaderMenu = ({
  label,
  buttonLabel,
  button,
  isOpen,
  onOpenChange,
  className = '',
  buttonClassName,
  menuClassName,
  children,
}: Props) => {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const openedByKey = useRef(false);

  useClickOutside([rootRef], () => onOpenChange(false), isOpen);

  // The keyboard starts on an item. After a click only the menu itself has the focus,
  // so that a stray Enter does not log the user out.
  useEffect(() => {
    const menu = menuRef.current;
    if (!isOpen || !menu) return;
    const item =
      openedByKey.current &&
      (menu.querySelector<HTMLElement>('[aria-checked="true"]') ??
        menu.querySelector<HTMLElement>('[role^="menuitem"]'));
    (item || menu).focus({ preventScroll: true });
  }, [isOpen]);

  const open = (byKey: boolean) => {
    openedByKey.current = byKey;
    onOpenChange(true);
  };

  const close = () => {
    onOpenChange(false);
    buttonRef.current?.focus({ preventScroll: true });
  };

  const handleButtonClick = (e: MouseEvent) => {
    if (isOpen) close();
    else open(e.detail === 0); // 0: Enter or Space
  };

  const handleMenuClick = (e: MouseEvent) => {
    if ((e.target as Element).closest('[role^="menuitem"]')) close();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!isOpen) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      open(true);
      return;
    }

    if (e.key === 'Escape') return close();
    if (e.key === 'Tab') return onOpenChange(false);
    // The Enter that opened the menu, still held down, must not choose an item.
    if (e.key === 'Enter' && e.repeat) return e.preventDefault();

    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ??
        [],
    );
    const current = items.findIndex((item) => item === document.activeElement);
    const next = {
      ArrowDown: (current + 1) % items.length,
      ArrowUp: Math.max(current, 0) - 1,
      Home: 0,
      End: -1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    items.at(next)?.focus();
  };

  return (
    <div ref={rootRef} className={className} onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={buttonLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={handleButtonClick}
        className={`flex h-[46px] cursor-pointer items-center rounded-[14px] text-sm font-semibold transition-colors duration-180 hover:bg-white/9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 aria-expanded:bg-white/9 ${buttonClassName}`}
      >
        {button}
      </button>

      {/* 10px below the bar. In a low window its content scrolls.
          "visibility" only moves on closing: the focus cannot enter a hidden menu. */}
      <div
        className={`absolute top-[calc(100%+10px)] flex max-h-[calc(100dvh-110px)] max-w-full flex-col overflow-hidden rounded-[20px] bg-[linear-gradient(rgba(17,62,56,0.93),rgba(7,34,31,0.96))] shadow-[0_26px_60px_rgba(2,13,10,0.5)] backdrop-blur-[28px] duration-180 motion-reduce:transition-none ${
          isOpen
            ? 'transition-[opacity,translate]'
            : 'invisible -translate-y-2 opacity-0 transition-[opacity,translate,visibility] motion-reduce:translate-y-0'
        } ${menuClassName}`}
      >
        <span className="light-rim z-1 bg-[radial-gradient(58%_64px_at_50%_0,rgba(255,232,186,0.95),rgba(255,232,186,0)),linear-gradient(rgba(255,255,255,0.24),rgba(255,255,255,0.1))]" />

        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={label}
          tabIndex={-1}
          onClick={handleMenuClick}
          className="min-h-0 overflow-y-auto outline-none scrollbar-thin-emerald"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default HeaderMenu;
