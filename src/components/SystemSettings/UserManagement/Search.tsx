import type { ReactNode } from 'react';
import { useFormik } from 'formik';
import Input from '../../common/Input';
import SearchForm from '../../common/SearchForm';
import { FILTER_FIELD } from '../../../utils/constants';
import { useTranslation } from 'react-i18next';

export type UserFilter = { userid: string; name: string };

type Props = {
  /** Called on submit; the page reloads the list with these filters. */
  onSearch: (filter: UserFilter) => void;
  /** Buttons at the end of the row. */
  actions: ReactNode;
};

const Search = ({ onSearch, actions }: Props) => {
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: { userid: '', name: '' },
    onSubmit: (data) => onSearch({ ...data }),
  });

  return (
    <SearchForm onSubmit={formik.handleSubmit} actions={actions} inlineActions>
      <div className={FILTER_FIELD}>
        <Input
          label={t('usermmt.userid')}
          type="text"
          name="userid"
          value={formik.values.userid}
          onChange={formik.handleChange}
          placeholder={t('usermmt.enter_userid')}
        />
      </div>
      <div className={FILTER_FIELD}>
        <Input
          label={t('usermmt.name')}
          type="text"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          placeholder={t('usermmt.enter_name')}
        />
      </div>
    </SearchForm>
  );
};

export default Search;
