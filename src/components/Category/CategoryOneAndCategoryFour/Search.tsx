import { useFormik } from 'formik';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  CloudUpload,
  Eye,
  Search as SearchIcon,
  type LucideIcon,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  getDataCat1AndCat4,
  resetDataCat1AndCat4,
} from '../../../features/categorySlice';
import { generateFileExcel, previewPayload } from '../../../features/fileSlice';
import { fetchDataAutoSendCMSCat1AndCat4 } from '../../../features/autosendcmsSlice';
import { createLogCat1AndCat4 } from '../../../features/logcatSlice';
import cmsApi from '../../../api/cms';
import { Toast } from '../../../utils/Toast';
import Button from '../../common/Button';
import Checkbox from '../../common/Checkbox';
import Input from '../../common/Input';
import Select from '../../common/Select';
import ExcelIcon from '../../../assets/images/excel-icon.png';
import { FACTORIES } from '../../../utils/constants';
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

// Small screens: two fields per row if a date fits, and buttons that fill their row.
const FIELD =
  'min-w-0 flex-[1_1_max(50%_-_6px,130px)] menu:max-w-[230px] menu:flex-[1_1_150px]';
const ACTION = 'flex-auto menu:flex-none';

/** Between 901px and 1420px the row of buttons has no room for icons. */
const ACTION_ICON = 'menu:max-[1420px]:hidden';

const withIcon = (Icon: LucideIcon, text: string, className = '') => (
  <span className="flex items-center gap-2">
    <Icon size={20} strokeWidth={1.7} className={`shrink-0 ${className}`} />
    {text}
  </span>
);

type Props = {
  activeSort: { sortField: string; sortOrder: string };
  dateFrom: string;
  setDateFrom: (v: string) => void;
  dateTo: string;
  setDateTo: (v: string) => void;
  factory: string;
  setFactory: (v: string) => void;
  usage: boolean;
  setUsage: (v: boolean) => void;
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
  usage,
  setUsage,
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
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      dateFrom,
      dateTo,
      factory,
      dockey,
      usage,
      unitWeight,
      weight,
      departure,
    },
    onSubmit: async (data) => {
      dispatch(resetDataCat1AndCat4());
      setDateFrom(data.dateFrom);
      setDateTo(data.dateTo);
      setFactory(data.factory);
      setDockey(data.dockey);
      setUsage(data.usage);
      setUnitWeight(data.unitWeight);
      setWeight(data.weight);
      setDeparture(data.departure);
      await dispatch(
        getDataCat1AndCat4({
          dateFrom: data.dateFrom,
          dateTo: data.dateTo,
          factory: data.factory,
          usage: data.usage,
          unitWeight: data.unitWeight,
          weight: data.weight,
          departure: data.departure,
          page: 1,
          sortField: activeSort.sortField,
          sortOrder: activeSort.sortOrder,
        }),
      );
      setLoadingFetch(true);
      await dispatch(
        fetchDataAutoSendCMSCat1AndCat4({
          dateFrom: data.dateFrom,
          dateTo: data.dateTo,
          factory: data.factory,
          dockey: data.dockey,
        }),
      );
      setLoadingFetch(false);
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
        usage: formik.values.usage,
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
    setLoadingCMS(false);
  };

  const cmsCount = autoSendCMSCat1AndCat4?.length ?? 0;

  return (
    <form onSubmit={formik.handleSubmit} className="relative shrink-0">
      <div className="flex flex-wrap items-end gap-3 px-4 pt-4 menu:px-6 menu:pt-[18px]">
        <div className={FIELD}>
          <Input
            label={t('main.date_from')}
            type="date"
            name="dateFrom"
            value={formik.values.dateFrom}
            onChange={formik.handleChange}
          />
        </div>
        <div className={FIELD}>
          <Input
            label={t('main.date_to')}
            type="date"
            name="dateTo"
            value={formik.values.dateTo}
            onChange={formik.handleChange}
          />
        </div>
        <div className={FIELD}>
          <Select
            label={t('main.factory')}
            name="factory"
            value={formik.values.factory}
            onChange={formik.handleChange}
            isShowAllSelect={true}
            showAllSelect={true}
            options={FACTORIES}
          />
        </div>
        <div className={FIELD}>
          <Select
            label={t('cat1andcat4.dockey')}
            name="dockey"
            value={formik.values.dockey}
            onChange={formik.handleChange}
            options={DOCKEY_OPTIONS}
          />
        </div>
        <Button
          label={withIcon(SearchIcon, t('main.search'))}
          type="submit"
          variant="search"
          className="flex-[1_1_100%] menu:flex-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3 px-4 pt-3.5 pb-4 menu:px-6 menu:py-4">
        <div className="-ml-2.5 flex flex-wrap gap-0.5">
          <Checkbox
            title={t('cat1andcat4.qty_usage')}
            id="usage"
            name="usage"
            checked={formik.values.usage}
            onChange={formik.handleChange}
          />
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
          <Button
            label={withIcon(
              Eye,
              loadingPreview
                ? t('common.loading')
                : t('common.preview_payload'),
              `text-emerald-200 ${ACTION_ICON}`,
            )}
            type="button"
            onClick={onPreviewPayload}
            variant="secondary"
            className={ACTION}
            disabled={loadingPreview}
          />
          <Button
            label={
              loadingExcel ? t('common.loading') : t('main.export_excel_file')
            }
            type="button"
            onClick={onExportExcel}
            variant="excel"
            className={`${ACTION} menu:max-[1420px]:[&>img]:hidden`}
            imgSrc={ExcelIcon}
            disabled={loadingExcel}
          />
          <Button
            label={withIcon(
              CloudUpload,
              loadingFetch
                ? t('common.loading_erp')
                : loadingCMS
                  ? t('common.loading')
                  : `${t('main.send_to_CMS')} (${cmsCount})`,
              ACTION_ICON,
            )}
            type="button"
            onClick={onSendToCMS}
            variant="cms"
            className={ACTION}
            disabled={loadingCMS || loadingFetch || cmsCount === 0}
          />
        </div>
      </div>
    </form>
  );
};

export default Search;
