import { useFormik } from 'formik';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  getDataCat1AndCat4,
  resetDataCat1AndCat4,
} from '../../../features/categorySlice';
import { generateFileExcel, previewPayload } from '../../../features/fileSlice';
import {
  clearCMSRows,
  fetchDataAutoSendCMSCat1AndCat4,
} from '../../../features/autosendcmsSlice';
import { createLogCat1AndCat4 } from '../../../features/logcatSlice';
import { getErrorMessage } from '../../../features/helpers';
import cmsApi from '../../../api/cms';
import { Toast } from '../../../utils/Toast';
import Checkbox from '../../common/Checkbox';
import SearchForm from '../../common/SearchForm';
import Select from '../../common/Select';
import CmsActions from '../CmsActions';
import DateFactoryFields from '../DateFactoryFields';
import { FILTER_FIELD } from '../../../utils/constants';
import { toastStatus, logResultToastOptions } from '../../../utils/toastResult';
import i18n from '../../../i18n';

const DOCKEY_OPTIONS = [
  { name: '4.1 (CAT1)', value: '4.1' },
  { name: '3.1 (CAT4)', value: '3.1' },
];

const CMS_TOAST_BASE = {
  confirmButtonText: 'OK',
  toast: false,
  position: 'center' as const,
  showConfirmButton: true,
  timerProgressBar: false,
  timer: undefined,
  allowOutsideClick: false,
  allowEscapeKey: false,
};

type Props = {
  activeSort: { sortField: string; sortOrder: string };
  dateFrom: string;
  setDateFrom: (v: string) => void;
  dateTo: string;
  setDateTo: (v: string) => void;
  factory: string;
  setFactory: (v: string) => void;
  unitWeight: boolean;
  setUnitWeight: (v: boolean) => void;
  weight: boolean;
  setWeight: (v: boolean) => void;
  departure: boolean;
  setDeparture: (v: boolean) => void;
  dockey: string;
  setDockey: (v: string) => void;
  loadingFetch: boolean;
  setLoadingFetch: (v: boolean) => void;
};

const Search = ({
  activeSort,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  factory,
  setFactory,
  unitWeight,
  setUnitWeight,
  weight,
  setWeight,
  departure,
  setDeparture,
  dockey,
  setDockey,
  loadingFetch,
  setLoadingFetch,
}: Props) => {
  const { autoSendCMSCat1AndCat4 } = useAppSelector(
    (state) => state.autosendcms,
  );
  const [loadingCMS, setLoadingCMS] = useState(false);
  const [loadingExcel, setLoadingExcel] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const dispatch = useAppDispatch();
  const lastSearch = useRef(0);
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      dateFrom,
      dateTo,
      factory,
      dockey,
      unitWeight,
      weight,
      departure,
    },
    onSubmit: async (data) => {
      const search = ++lastSearch.current;
      dispatch(resetDataCat1AndCat4());
      // The rows of the previous search must not be sent while (or if) this one fails to load.
      dispatch(clearCMSRows('autoSendCMSCat1AndCat4'));
      setLoadingFetch(true);
      setDateFrom(data.dateFrom);
      setDateTo(data.dateTo);
      setFactory(data.factory);
      setDockey(data.dockey);
      setUnitWeight(data.unitWeight);
      setWeight(data.weight);
      setDeparture(data.departure);
      try {
        await dispatch(
          getDataCat1AndCat4({
            dateFrom: data.dateFrom,
            dateTo: data.dateTo,
            factory: data.factory,
            unitWeight: data.unitWeight,
            weight: data.weight,
            departure: data.departure,
            page: 1,
            sortField: activeSort.sortField,
            sortOrder: activeSort.sortOrder,
          }),
        );
        // A newer search has started: it reads its own rows.
        if (search !== lastSearch.current) return;
        await dispatch(
          fetchDataAutoSendCMSCat1AndCat4({
            dateFrom: data.dateFrom,
            dateTo: data.dateTo,
            factory: data.factory,
            dockey: data.dockey,
          }),
        );
      } finally {
        if (search === lastSearch.current) setLoadingFetch(false);
      }
    },
  });

  const onExportExcel = async () => {
    setLoadingExcel(true);
    const result = await dispatch(
      generateFileExcel({
        module: 'Cat1AndCat4',
        dateFrom: formik.values.dateFrom,
        dateTo: formik.values.dateTo,
        factory: formik.values.factory,
        unitWeight: formik.values.unitWeight,
        weight: formik.values.weight,
        departure: formik.values.departure,
      }),
    );
    if (generateFileExcel.fulfilled.match(result)) {
      toastStatus(result.payload);
    }
    setLoadingExcel(false);
  };

  const onPreviewPayload = async () => {
    setLoadingPreview(true);
    const result = await dispatch(
      previewPayload({
        module: 'Cat1AndCat4',
        dateFrom: formik.values.dateFrom,
        dateTo: formik.values.dateTo,
        factory: formik.values.factory,
        dockeyCMS: formik.values.dockey,
      }),
    );
    if (previewPayload.fulfilled.match(result)) {
      toastStatus(result.payload);
    }
    setLoadingPreview(false);
  };

  const onSendToCMS = async () => {
    setLoadingCMS(true);
    try {
      const response = await cmsApi.createCMS(autoSendCMSCat1AndCat4);
      if (response.std_data.execution.code === '0') {
        const result = await dispatch(
          createLogCat1AndCat4(autoSendCMSCat1AndCat4),
        );
        Toast.fire({
          ...logResultToastOptions(result),
          ...CMS_TOAST_BASE,
        });
      } else {
        Toast.fire({
          title: i18n.t('common.send_cms_failed'),
          icon: 'error',
          ...CMS_TOAST_BASE,
        });
      }
    } catch (error) {
      Toast.fire({
        title: i18n.t('common.send_cms_failed'),
        text: getErrorMessage(error),
        icon: 'error',
        ...CMS_TOAST_BASE,
      });
    } finally {
      setLoadingCMS(false);
    }
  };

  return (
    <SearchForm
      onSubmit={formik.handleSubmit}
      actions={
        <div className="flex flex-auto flex-wrap items-center justify-between gap-x-2 gap-y-3">
          <div className="-ml-2.5 flex flex-wrap gap-0.5">
            <Checkbox
              title={t('cat1andcat4.unit_weight')}
              id="unitweight"
              name="unitWeight"
              checked={formik.values.unitWeight}
              onChange={formik.handleChange}
            />
            <Checkbox
              title={t('cat1andcat4.weight')}
              id="weight"
              name="weight"
              checked={formik.values.weight}
              onChange={formik.handleChange}
            />
            <Checkbox
              title={t('cat1andcat4.departure')}
              id="departure"
              name="departure"
              checked={formik.values.departure}
              onChange={formik.handleChange}
            />
          </div>
          <div className="flex flex-auto flex-wrap gap-2 menu:flex-none">
            <CmsActions
              cmsCount={autoSendCMSCat1AndCat4?.length ?? 0}
              loadingFetch={loadingFetch}
              loadingCMS={loadingCMS}
              loadingExcel={loadingExcel}
              loadingPreview={loadingPreview}
              onSendToCMS={onSendToCMS}
              onExportExcel={onExportExcel}
              onPreviewPayload={onPreviewPayload}
            />
          </div>
        </div>
      }
    >
      <DateFactoryFields
        values={formik.values}
        onChange={formik.handleChange}
      />
      <div className={FILTER_FIELD}>
        <Select
          label={t('cat1andcat4.dockey')}
          name="dockey"
          value={formik.values.dockey}
          onChange={formik.handleChange}
          options={DOCKEY_OPTIONS}
        />
      </div>
    </SearchForm>
  );
};

export default Search;
