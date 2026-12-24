import type { FormEvent, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import Button from './Button';

type Props = {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  /** Fields of the first row, each in an element with the class FILTER_FIELD. */
  children: ReactNode;
  /** The other buttons, with the class ACTION_BUTTON. */
  actions?: ReactNode;
  /**
   * Puts them in the first row, not in a row of their own: at its end, or right
   * after the Search button.
   */
  inlineActions?: boolean | 'after-search';
  /** Space around the form; by default that of a form at the top of the glass panel. */
  className?: string;
};

/** Search form above a table: the fields and the Search button, then the other buttons. */
const SearchForm = ({
  onSubmit,
  children,
  actions,
  inlineActions,
  className = 'p-4 menu:px-6 menu:pt-[18px]',
}: Props) => {
  const { t } = useTranslation();

  return (
    <form
      onSubmit={onSubmit}
      className={`relative flex shrink-0 flex-wrap items-end gap-3 ${className}`}
    >
      {children}
      <Button
        label={t('main.search')}
        type="submit"
        variant="search"
        icon={Search}
        className="flex-[1_1_100%] menu:flex-none"
      />
      {actions && (
        <div
          className={`mt-0.5 flex basis-full flex-wrap items-center gap-2 menu:mt-1 ${inlineActions ? 'menu:basis-auto' : ''} ${inlineActions === true ? 'menu:ml-auto' : ''}`}
        >
          {actions}
        </div>
      )}
    </form>
  );
};

export default SearchForm;
