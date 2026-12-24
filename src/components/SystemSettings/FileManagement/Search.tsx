import { useFormik } from 'formik';
import Input from '../../common/Input';
import SearchForm from '../../common/SearchForm';
import { FILTER_FIELD } from '../../../utils/constants';
import { useTranslation } from 'react-i18next';

export type FileFilter = { module: string; file_name: string };

type Props = {
  /** Called on submit; the page reloads the list with these filters. */
  onSearch: (filter: FileFilter) => void;
};

const Search = ({ onSearch }: Props) => {
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: { module: '', file_name: '' },
    onSubmit: (data) => onSearch({ ...data }),
  });

  return (
    <SearchForm onSubmit={formik.handleSubmit}>
      <div className={FILTER_FIELD}>
        <Input
          label={t('filemmt.module')}
          type="text"
          name="module"
          value={formik.values.module}
          onChange={formik.handleChange}
          placeholder={t('filemmt.enter_module')}
        />
      </div>
      <div className={FILTER_FIELD}>
        <Input
          label={t('filemmt.file_name')}
          type="text"
          name="file_name"
          value={formik.values.file_name}
          onChange={formik.handleChange}
          placeholder={t('filemmt.enter_file_name')}
        />
      </div>
    </SearchForm>
  );
};

export default Search;
