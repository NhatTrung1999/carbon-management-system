import type { ReactNode } from 'react';
import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import Input from '../common/Input';
import SearchForm from '../common/SearchForm';
import { FILTER_FIELD } from '../../utils/constants';

export type MasterDataSearchField = {
  /** Column the text is looked up in. */
  state: string;
  /** Translation keys. */
  name: string;
  placeholder: string;
};

type Props = {
  fields: MasterDataSearchField[];
  /** Called on submit with the text of each field, by column. */
  onSearch: (filter: Record<string, string>) => void;
  /** Buttons after the Search button. */
  actions: ReactNode;
};

const MasterDataSearch = ({ fields, onSearch, actions }: Props) => {
  const { t } = useTranslation();
  const formik = useFormik<Record<string, string>>({
    initialValues: Object.fromEntries(fields.map(({ state }) => [state, ''])),
    onSubmit: (data) => onSearch({ ...data }),
  });

  return (
    <SearchForm
      onSubmit={formik.handleSubmit}
      actions={actions}
      inlineActions="after-search"
      className="mb-4 sm:mb-5"
    >
      {fields.map(({ state, name, placeholder }) => (
        <div key={state} className={FILTER_FIELD}>
          <Input
            label={t(name)}
            type="text"
            name={state}
            value={formik.values[state]}
            onChange={formik.handleChange}
            placeholder={t(placeholder)}
          />
        </div>
      ))}
    </SearchForm>
  );
};

export default MasterDataSearch;
