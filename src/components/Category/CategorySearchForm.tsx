import type { ChangeEvent, ComponentProps, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import SearchForm from '../common/SearchForm';
import Select from '../common/Select';
import CmsActions from './CmsActions';
import DateFactoryFields from './DateFactoryFields';
import { FILTER_FIELD } from '../../utils/constants';

type SelectOption = { name: string; value: string };

type Props = ComponentProps<typeof CmsActions> & {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;

  dateFrom: string;
  dateTo: string;
  factory: string;
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;

  dockeyOptions?: SelectOption[];
  dockey?: string;

  ryOptions?: SelectOption[];
  ry?: string;
};

/** Search form of CAT 5, 7 and 9 & 12. */
const CategorySearchForm = ({
  onSubmit,
  dateFrom,
  dateTo,
  factory,
  handleChange,
  dockeyOptions,
  dockey,
  ryOptions,
  ry,
  ...actions
}: Props) => {
  const { t } = useTranslation();

  return (
    <SearchForm onSubmit={onSubmit} actions={<CmsActions {...actions} />}>
      <DateFactoryFields
        values={{ dateFrom, dateTo, factory }}
        onChange={handleChange}
      />
      {dockeyOptions && (
        <div className={FILTER_FIELD}>
          <Select
            label={t('cat1andcat4.dockey')}
            name="dockey"
            value={dockey}
            onChange={handleChange}
            options={dockeyOptions}
          />
        </div>
      )}
      {ryOptions && (
        <div className={FILTER_FIELD}>
          <Select
            label={t('cat9andcat12.ry')}
            name="ry"
            value={ry}
            onChange={handleChange}
            options={ryOptions}
          />
        </div>
      )}
    </SearchForm>
  );
};

export default CategorySearchForm;
