import { useState } from 'react';
import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import Button from '../common/Button';
import SearchForm from '../common/SearchForm';
import DataTable from '../common/DataTable';
import DateFactoryFields from './DateFactoryFields';
import ExcelIcon from '../../assets/images/excel-icon.png';
import { useInfiniteList } from '../../hooks/useInfiniteList';
import type { TableHeaderProps } from '../../types/table';
import type { DateFactoryFilter } from '../../types/query';
import type { PagedList } from '../../features/helpers';
import {
  ACTION_BUTTON,
  DEFAULT_FACTORY,
  SCROLL_ROOM,
} from '../../utils/constants';
import { downloadBlob } from '../../utils/download';
import { todayLocal } from '../../utils/formatDate';
import { Toast } from '../../utils/Toast';
import i18n from '../../i18n';

type LogFilters = DateFactoryFilter;

export type LogQuery = LogFilters & {
  page: number;
  sortField: string;
  sortOrder: string;
};

export type LogExport = {
  request: (filters: LogFilters) => Promise<BlobPart>;
  fileName: (filters: LogFilters) => string;
};

type Props<T> = {
  header: TableHeaderProps[];
  list: PagedList<T>;
  reset: () => void;
  fetch: (query: LogQuery) => void;
  /** Omit to hide the Export Excel button. */
  exportExcel?: LogExport;
};

/** Logging tab: date/factory search, optional Excel export and an infinite-scroll table. */
const LoggingPage = <T extends object>({
  header,
  list,
  reset,
  fetch,
  exportExcel,
}: Props<T>) => {
  const { t } = useTranslation();
  const { items, page, loading, hasMore } = list;

  const [filters, setFilters] = useState<LogFilters>({
    dateFrom: todayLocal(),
    dateTo: todayLocal(),
    factory: DEFAULT_FACTORY,
  });
  const [loadingExcel, setLoadingExcel] = useState(false);

  const { tableRef, activeSort, setActiveSort, onScroll } = useInfiniteList({
    initialSort: { sortField: header[0].state, sortOrder: 'asc' },
    page,
    loading,
    hasMore,
    reset,
    fetchPage: (page, sort) => fetch({ ...filters, page, ...sort }),
  });

  const formik = useFormik<LogFilters>({
    initialValues: filters,
    onSubmit: (values) => {
      setFilters(values);
      reset();
      fetch({ ...values, page: 1, ...activeSort });
    },
  });

  const onExportExcel = async () => {
    if (!exportExcel) return;
    setLoadingExcel(true);
    try {
      const response = await exportExcel.request(formik.values);
      downloadBlob(response, exportExcel.fileName(formik.values));
    } catch {
      Toast.fire({ icon: 'error', title: i18n.t('common.export_failed') });
    } finally {
      setLoadingExcel(false);
    }
  };

  return (
    <div className="flex min-h-full min-w-0 flex-col menu:h-full menu:min-h-0">
      <SearchForm
        onSubmit={formik.handleSubmit}
        className="mb-5"
        inlineActions="after-search"
        actions={
          exportExcel && (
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
          )
        }
      >
        <DateFactoryFields
          values={formik.values}
          onChange={formik.handleChange}
        />
      </SearchForm>
      <div className="flex min-h-[320px] min-w-0 flex-col menu:min-h-[240px] menu:flex-1">
        <DataTable
          header={header}
          data={items}
          loading={loading}
          activeSort={activeSort}
          onSortChange={setActiveSort}
          tableRef={tableRef}
          onScroll={onScroll}
          className={hasMore && items.length > 0 ? SCROLL_ROOM : undefined}
          dateFields={['CreatedAt']}
        />
      </div>
    </div>
  );
};

export default LoggingPage;
