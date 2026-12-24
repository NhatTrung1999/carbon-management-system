import type { LucideIcon } from 'lucide-react';

export type ButtonVariant =
  'primary' | 'secondary' | 'danger' | 'search' | 'excel' | 'cms';

export type ButtonProps = {
  label: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  onClick?: () => void;
  imgSrc?: string;
  icon?: LucideIcon;
  disabled?: boolean;
  variant?: ButtonVariant;
};

// ─── Variant styles ───────────────────────────────────────────────────────────

const VARIANTS = {
  primary: `bg-emerald-500/20 border-emerald-400/40 text-emerald-300
    hover:bg-emerald-500/30 hover:border-emerald-400/60 hover:text-emerald-200
    focus-visible:ring-emerald-400/40
    disabled:bg-emerald-900/10 disabled:border-emerald-900/20 disabled:text-emerald-700`,

  secondary: `bg-white/[0.06] border-white/[0.12] text-white/70
    hover:bg-white/[0.10] hover:border-white/[0.20] hover:text-white
    focus-visible:ring-white/20
    disabled:bg-white/[0.02] disabled:border-white/[0.06] disabled:text-white/20
    lake:not-disabled:text-white lake:[&>svg]:text-emerald-200`,

  danger: `bg-red-500/15 border-red-400/30 text-red-300
    hover:bg-red-500/25 hover:border-red-400/50 hover:text-red-200
    focus-visible:ring-red-400/40
    disabled:bg-red-900/10 disabled:border-red-900/20 disabled:text-red-800`,

  /** Main button of a page, such as Search: orange, green in the new design. */
  search: `bg-[#FF9119] border-[#FF9119]/60 text-white
    hover:bg-[#FF9119]/80
    focus-visible:ring-[#FF9119]/50
    disabled:opacity-50
    lake:min-h-11! lake:border-emerald-300/40 lake:bg-emerald-700 lake:px-[21px]!
    lake:hover:bg-[#0b8f66] lake:focus-visible:ring-emerald-300/60`,

  /** Excel import / export. */
  excel: `bg-green-500/20 border-green-400/40 text-white
    hover:bg-green-500
    focus-visible:ring-green-400/40
    disabled:opacity-50
    lake:border-white/12 lake:bg-white/6 lake:hover:border-white/20 lake:hover:bg-white/10`,

  /** Send to CMS. */
  cms: `bg-[#FFB619] border-[#FFB619]/60 text-white
    hover:bg-[#FFB619]/80
    focus-visible:ring-[#FFB619]/50
    disabled:opacity-50
    lake:border-[#fff0d0]/60 lake:bg-linear-to-b lake:from-[#ffdd9f] lake:to-[#f0b55a]
    lake:font-bold! lake:text-[#2b1d06] lake:shadow-[0_10px_26px_rgba(240,181,90,0.22)]
    lake:hover:from-[#ffe6b8] lake:hover:to-[#f6c270]`,
} as const;

const BASE = `relative inline-flex items-center justify-center gap-2 overflow-hidden
  max-w-full whitespace-normal rounded-xl border px-4 py-2.5 text-center sm:px-5 sm:whitespace-nowrap
  text-sm font-medium backdrop-blur-sm
  transition-all duration-200
  focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0
  disabled:cursor-not-allowed disabled:pointer-events-none
  active:scale-[0.97]
  lake:min-h-[42px] lake:rounded-[14px] lake:px-3.5 lake:py-1.5 lake:font-semibold lake:backdrop-blur-none`;

// ─── Component ────────────────────────────────────────────────────────────────

const Button = (props: ButtonProps) => {
  const {
    label,
    type = 'button',
    className,
    onClick,
    imgSrc,
    icon: Icon,
    disabled,
    variant = 'primary',
  } = props;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${BASE} ${VARIANTS[variant]} ${className ?? ''}`}
    >
      {/* Shimmer overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r
          from-white/[0.07] via-white/[0.03] to-transparent opacity-0
          transition-opacity duration-300 group-hover:opacity-100"
      />

      {imgSrc && (
        <img
          src={imgSrc}
          alt=""
          aria-hidden="true"
          className="h-5 w-5 shrink-0 object-contain"
        />
      )}
      {Icon && (
        <Icon
          size={20}
          strokeWidth={1.7}
          aria-hidden="true"
          className="shrink-0"
        />
      )}

      <span className="relative z-10">{label}</span>
    </button>
  );
};

export default Button;
