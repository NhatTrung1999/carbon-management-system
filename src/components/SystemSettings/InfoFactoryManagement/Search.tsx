import { useFormik } from 'formik';
import Input from '../../common/Input';
import SearchForm from '../../common/SearchForm';
import { FILTER_FIELD } from '../../../utils/constants';
import { useTranslation } from 'react-i18next';

export type InfoFactoryFilter = { companyName: string; city: string };

type Props = {
  /** Called on submit; the page reloads the list with these filters. */
  onSearch: (filter: InfoFactoryFilter) => void;
};

const Search = ({ onSearch }: Props) => {
  const { t } = useTranslation();
  const formik = useFormik({
    initialValues: { companyName: '', city: '' },
    onSubmit: (data) => onSearch({ ...data }),
  });

  return (
    <SearchForm onSubmit={formik.handleSubmit}>
      <div className={FILTER_FIELD}>
        <Input
          label={t('facinfo.com_name')}
          type="text"
          name="companyName"
          value={formik.values.companyName}
          onChange={formik.handleChange}
          placeholder={t('facinfo.enter_company_name')}
        />
      </div>
      <div className={FILTER_FIELD}>
        <Input
          label={t('facinfo.city')}
          type="text"
          name="city"
          value={formik.values.city}
          onChange={formik.handleChange}
          placeholder={t('facinfo.enter_city')}
        />
      </div>
    </SearchForm>
  );
};

export default Search;
