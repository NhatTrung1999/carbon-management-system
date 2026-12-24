import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../common/Button';
import CommonTable from '../common/Table';
import DataTable from '../common/DataTable';
import MasterDataSearch, {
  type MasterDataSearchField,
} from './MasterDataSearch';
import ExcelIcon from '../../assets/images/excel-icon.png';
import type { SortState, TableHeaderProps } from '../../types/table';

type Props<T> = {
  header: TableHeaderProps[];
  data: T[];
  loading: boolean;
  /** Loads the whole list with the given sort. */
  fetch: (sort: SortState) => void;
  /** Modal opened by the Import Excel button. */
  ImportModal: ComponentType<{ setIsOpen: (isOpen: boolean) => void }>;
  /** Cells are generated from the header unless a custom row renderer is given. */
  renderRow?: (item: T, index: number) => ReactNode;
  rowClassName?: (item: T, index: number) => string | undefined;
  dateFields?: string[];
  /** Search fields above the table; they filter the loaded list. */
  searchFields?: MasterDataSearchField[];
  /** Extra content such as confirm dialogs. */
  children?: ReactNode;
};

const HEADER_CLASS = 'bg-[#636e61]/90 backdrop-blur-md';

/** Rows that contain the text of every field, upper or lower case. */
const filterRows = <T extends object>(
  rows: T[],
  filter: Record<string, string>,
) => {
  const terms = Object.entries(filter)
    .map(([state, text]) => [state, text.trim().toLowerCase()])
    .filter(([, text]) => text);
  if (!terms.length) return rows;

  return rows.filter((row) =>
    terms.every(([state, text]) =>
      String((row as Record<string, unknown>)[state] ?? '')
        .toLowerCase()
        .includes(text),
    ),
  );
};

/** Master-data tab: an Import Excel button above a server-sorted table. */
const MasterDataTab = <T extends object>({
  header,
  data,
  loading,
  fetch,
  ImportModal,
  renderRow,
  rowClassName,
  dateFields,
  searchFields,
  children,
}: Props<T>) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSort, setActiveSort] = useState<SortState>({
    sortField: header[0].state,
    sortOrder: 'asc',
  });
  const [filter, setFilter] = useState<Record<string, string>>({});
  const tableRef = useRef<HTMLDivElement>(null);

  // Keeps the same array between renders: <Table /> resets its column filters on new data.
  const rows = useMemo(() => filterRows(data, filter), [data, filter]);

  const fetchRef = useRef(fetch);
  useEffect(() => {
    fetchRef.current = fetch;
  });

  useEffect(() => {
    fetchRef.current(activeSort);
  }, [activeSort]);

  const handleSearch = (next: Record<string, string>) => {
    setFilter(next);
    tableRef.current?.scrollTo({ top: 0 });
  };

  const importButton = (
    <Button
      label={t('main.import_excel_file')}
      type="button"
      variant="excel"
      // As high as the Search button when next to it.
      className={`w-full sm:w-auto ${searchFields ? 'lake:min-h-11!' : ''}`}
      imgSrc={ExcelIcon}
      onClick={() => setIsOpen(true)}
    />
  );

  return (
    <div className="flex min-h-full min-w-0 flex-col menu:h-full menu:min-h-0">
      {searchFields ? (
        <MasterDataSearch
          fields={searchFields}
          onSearch={handleSearch}
          actions={importButton}
        />
      ) : (
        <div className="mb-4 sm:mb-5 px-2 sm:px-0">{importButton}</div>
      )}

      {renderRow ? (
        <CommonTable
          tableRef={tableRef}
          header={header}
          data={rows}
          loading={loading}
          activeSort={activeSort}
          onSortChange={setActiveSort}
          renderRow={renderRow}
          rowClassName={rowClassName}
          headerClassName={HEADER_CLASS}
        />
      ) : (
        <DataTable
          tableRef={tableRef}
          header={header}
          data={rows}
          loading={loading}
          activeSort={activeSort}
          onSortChange={setActiveSort}
          dateFields={dateFields}
        />
      )}

      {isOpen && <ImportModal setIsOpen={setIsOpen} />}
      {children}
    </div>
  );
};

export default MasterDataTab;
