import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from '../../../components/common/PageLayout';
import TableFrame from '../../../components/common/TableFrame';
import Table from '../../../components/SystemSettings/FileManagement/Table';
import Search, {
  type FileFilter,
} from '../../../components/SystemSettings/FileManagement/Search';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { getData } from '../../../features/fileSlice';
import { HEADER } from '../../../types/filemanagement';
import type { SortState } from '../../../types/table';

const FileManagement = () => {
  const { file } = useAppSelector((state) => state.file);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const [activeSort, setActiveSort] = useState<SortState>({
    sortField: HEADER[4].state,
    sortOrder: 'desc',
  });

  const [filter, setFilter] = useState<FileFilter>({
    module: '',
    file_name: '',
  });

  // Search, sort and the "file ready" socket event all reload through here.
  const reload = useCallback(() => {
    dispatch(getData({ ...filter, ...activeSort }));
  }, [dispatch, filter, activeSort]);

  useEffect(reload, [reload]);

  return (
    <PageLayout name={t('filemmt.file_management')}>
      <Search onSearch={setFilter} />
      <TableFrame>
        <Table
          header={HEADER}
          data={file}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          onReload={reload}
        />
      </TableFrame>
    </PageLayout>
  );
};

export default FileManagement;
