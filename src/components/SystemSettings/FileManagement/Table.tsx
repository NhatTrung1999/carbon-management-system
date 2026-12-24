import { useTranslation } from 'react-i18next';
import { FaCircleCheck } from 'react-icons/fa6';
import { useAppSelector } from '../../../app/hooks';
import { useSocket } from '../../../hooks/useSocket';
import Chip from '../../common/Chip';
import CommonTable, { Td } from '../../common/Table';
import fileManagementApi from '../../../api/filemanagement';
import type { TableHeaderProps, SortState } from '../../../types/table';
import type { IFileManagement } from '../../../types/filemanagement';
import { formatDate } from '../../../utils/formatDate';
import { Toast } from '../../../utils/Toast';
import { downloadBlob } from '../../../utils/download';
import i18n from '../../../i18n';

type Props = {
  header: TableHeaderProps[];
  activeSort: SortState;
  setActiveSort: (data: SortState) => void;
  data: IFileManagement[];
  /** Reloads the list with the page's current search and sort. */
  onReload: () => void;
};

// Status badge — Done / Pending
const StatusBadge = ({ done }: { done: boolean }) => {
  const { t } = useTranslation();
  return done ? (
    <Chip tone="emerald">
      <FaCircleCheck className="h-3 w-3 shrink-0" />
      {t('common.done')}
    </Chip>
  ) : (
    <Chip tone="amber">
      <span className="h-3 w-3 shrink-0 animate-spin rounded-full border-2 border-current/30 border-t-current" />
      {t('common.pending')}
    </Chip>
  );
};

const Table = ({
  header,
  activeSort,
  setActiveSort,
  data,
  onReload,
}: Props) => {
  const { loading } = useAppSelector((state) => state.file);

  // ── Socket listeners ──────────────────────────────────────────────────────
  useSocket(import.meta.env.VITE_URLS, {
    'file-excel-done': (msg) => {
      Toast.fire({ title: msg, icon: 'success' });
      onReload();
    },
    'file-excel-error': (msg) => {
      Toast.fire({ title: msg, icon: 'error' });
    },
  });

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleDownload = async (id: string, fileName: string) => {
    try {
      const res = await fileManagementApi.downloadFile(id);
      downloadBlob(res, fileName || 'file.xlsx');
    } catch {
      Toast.fire({ icon: 'error', title: i18n.t('common.file_not_found') });
    }
  };

  const handleRowClick = (item: IFileManagement) => {
    if (item.Status) {
      handleDownload(item.ID, item.File_Name);
    } else {
      Toast.fire({ title: i18n.t('common.file_pending'), icon: 'warning' });
    }
  };

  return (
    <CommonTable
      header={header}
      data={data}
      loading={loading}
      activeSort={activeSort}
      onSortChange={setActiveSort}
      headerClassName="bg-[#636e61]/90 backdrop-blur-md"
      onRowClick={handleRowClick}
      rowClassName={() => 'cursor-pointer hover:bg-emerald-300/8'}
      renderRow={(item) => (
        <>
          <Td>{item.Module}</Td>
          <Td>{item.File_Name}</Td>
          <Td>
            <StatusBadge done={Boolean(item.Status)} />
          </Td>
          <Td>{item.CreatedAt}</Td>
          <Td>{formatDate(item.CreatedDate)}</Td>
        </>
      )}
    />
  );
};

export default Table;
