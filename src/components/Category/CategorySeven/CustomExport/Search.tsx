import { useFormik } from 'formik';

import ExcelIcon from '../../../../assets/images/excel-icon.png';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../../../../app/hooks';
import {
  getCustomExport,
  resetDataCustomExport,
} from '../../../../features/categorySlice';
import { generateFileExcel } from '../../../../features/fileSlice';
import SearchForm from '../../../common/SearchForm';
import DateFactoryFields from '../../DateFactoryFields';
import { ACTION_BUTTON } from '../../../../utils/constants';
import Button from '../../../common/Button';
import { toastStatus } from '../../../../utils/toastResult';

type Props = {
  field: string[];
  activeSort: {
    sortField: string;
    sortOrder: string;
  };
  dateFrom: string;
  setDateFrom: (dateVal: string) => void;
  dateTo: string;
  setDateTo: (dateVal: string) => void;
  factory: string;
  setFactory: (factoryVal: string) => void;
};

const Search = ({
  field,
  activeSort,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  factory,
  setFactory,
}: Props) => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const [loadingExcel, setLoadingExcel] = useState<boolean>(false);

  const formik = useFormik({
    initialValues: {
      dateFrom: dateFrom,
      dateTo: dateTo,
      factory: factory,
    },
    onSubmit: async (data) => {
      dispatch(resetDataCustomExport());
      setDateFrom(data.dateFrom);
      setDateTo(data.dateTo);
      setFactory(data.factory);
      dispatch(
        getCustomExport({
          dateFrom: data.dateFrom,
          dateTo: data.dateTo,
          factory: data.factory,
          page: 1,
          sortField: activeSort.sortField,
          sortOrder: activeSort.sortOrder,
        }),
      );
    },
  });

  useEffect(() => {}, []);

  const onExportExcel = async () => {
    setLoadingExcel(true);
    const result = await dispatch(
      generateFileExcel({
        module: 'CustomExport',
        dateFrom: formik.values.dateFrom,
        dateTo: formik.values.dateTo,
        factory: formik.values.factory,
        field: field,
      }),
    );
    setLoadingExcel(false);
    if (generateFileExcel.fulfilled.match(result)) {
      toastStatus(result.payload);
    }
  };

  return (
    <SearchForm
      onSubmit={formik.handleSubmit}
      className="mb-5"
      inlineActions="after-search"
      actions={
        <Button
          label={
            loadingExcel ? t('common.loading') : t('main.export_excel_file')
          }
          type="button"
          onClick={onExportExcel}
          variant="excel"
          // As high as the Search button next to it.
          className={`${ACTION_BUTTON} lake:min-h-11!`}
          imgSrc={ExcelIcon}
          disabled={loadingExcel}
        />
      }
    >
      <DateFactoryFields
        values={formik.values}
        onChange={formik.handleChange}
      />
    </SearchForm>
  );
};

export default Search;
