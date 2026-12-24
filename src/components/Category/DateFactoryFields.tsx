import type { ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';
import Input from '../common/Input';
import Select from '../common/Select';
import type { DateFactoryFilter } from '../../types/query';
import { FACTORIES, FILTER_FIELD } from '../../utils/constants';

type Props = {
  values: DateFactoryFilter;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
};

/** Date From, Date To and Factory: the first fields of every category search form. */
const DateFactoryFields = ({ values, onChange }: Props) => {
  const { t } = useTranslation();

  return (
    <>
      <div className={FILTER_FIELD}>
        <Input
          label={t('main.date_from')}
          type="date"
          name="dateFrom"
          value={values.dateFrom}
          onChange={onChange}
        />
      </div>
      <div className={FILTER_FIELD}>
        <Input
          label={t('main.date_to')}
          type="date"
          name="dateTo"
          value={values.dateTo}
          onChange={onChange}
        />
      </div>
      <div className={FILTER_FIELD}>
        <Select
          label={t('main.factory')}
          name="factory"
          value={values.factory}
          onChange={onChange}
          isShowAllSelect={true}
          showAllSelect={true}
          options={FACTORIES}
        />
      </div>
    </>
  );
};

export default DateFactoryFields;
