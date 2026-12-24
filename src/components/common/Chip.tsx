import type { ReactNode } from 'react';

const TONES = {
  emerald: 'bg-emerald-300/15 text-emerald-200',
  amber: 'bg-[#ffd58a]/15 text-[#ffdd9f]',
} as const;

type Props = { tone: keyof typeof TONES; children: ReactNode };

/** Small coloured label of a status in a table. */
const Chip = ({ tone, children }: Props) => (
  <span
    className={`inline-flex h-[26px] items-center gap-1.5 rounded-full px-[11px] text-[13px] font-semibold ${TONES[tone]}`}
  >
    {children}
  </span>
);

export default Chip;
