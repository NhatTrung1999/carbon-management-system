import { useFormik } from 'formik';
import { useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { getDataCat5, resetDataCat5 } from '../../../features/categorySlice';
import { generateFileExcel, previewPayload } from '../../../features/fileSlice';
import {
  clearCMSRows,
  fetchDataAutoSendCMSCat5,
} from '../../../features/autosendcmsSlice';
import { createLogCat5 } from '../../../features/logcatSlice';
import { getErrorMessage } from '../../../features/helpers';
import cmsApi from '../../../api/cms';
import { Toast } from '../../../utils/Toast';
import CategorySearchForm from '../CategorySearchForm';
import { toastStatus, logResultToastOptions } from '../../../utils/toastResult';
import i18n from '../../../i18n';

const DOCKEY_OPTIONS = [
  { name: '3.6 (CAT4)', value: '3.6' },
  { name: '4.4 (CAT5)', value: '4.4' },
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
  dockey,
  setDockey,
  loadingFetch,
  setLoadingFetch,
}: Props) => {
  const { autoSendCMSCat5 } = useAppSelector((state) => state.autosendcms);
  const [loadingCMS, setLoadingCMS] = useState(false);
  const [loadingExcel, setLoadingExcel] = useState(false);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const dispatch = useAppDispatch();
  const lastSearch = useRef(0);

  const formik = useFormik({
    initialValues: { dateFrom, dateTo, factory, dockey },
    onSubmit: async (data) => {
      const search = ++lastSearch.current;
      dispatch(resetDataCat5());
      // The rows of the previous search must not be sent while (or if) this one fails to load.
      dispatch(clearCMSRows('autoSendCMSCat5'));
      setLoadingFetch(true);
      setDateFrom(data.dateFrom);
      setDateTo(data.dateTo);
      setFactory(data.factory);
      setDockey(data.dockey);
      try {
        await dispatch(
          getDataCat5({
            dateFrom: data.dateFrom,
            dateTo: data.dateTo,
            factory: data.factory,
            page: 1,
            sortField: activeSort.sortField,
            sortOrder: activeSort.sortOrder,
          }),
        );
        // A newer search has started: it reads its own rows.
        if (search !== lastSearch.current) return;
        await dispatch(
          fetchDataAutoSendCMSCat5({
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
        module: 'Cat5',
        dateFrom: formik.values.dateFrom,
        dateTo: formik.values.dateTo,
        factory: formik.values.factory,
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
        module: 'Cat5',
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
      const response = await cmsApi.createCMS(autoSendCMSCat5);
      if (response.std_data.execution.code === '0') {
        const result = await dispatch(createLogCat5(autoSendCMSCat5));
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
    <CategorySearchForm
      onSubmit={formik.handleSubmit}
      dateFrom={formik.values.dateFrom}
      dateTo={formik.values.dateTo}
      factory={formik.values.factory}
      handleChange={formik.handleChange}
      dockeyOptions={DOCKEY_OPTIONS}
      dockey={formik.values.dockey}
      cmsCount={autoSendCMSCat5?.length ?? 0}
      loadingFetch={loadingFetch}
      loadingCMS={loadingCMS}
      loadingExcel={loadingExcel}
      loadingPreview={loadingPreview}
      onSendToCMS={onSendToCMS}
      onExportExcel={onExportExcel}
      onPreviewPayload={onPreviewPayload}
    />
  );
};

export default Search;
