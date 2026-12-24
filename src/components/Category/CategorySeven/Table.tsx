import type { RefObject, UIEventHandler } from 'react';
import { useAppSelector } from '../../../app/hooks';
import type { ICat7Data } from '../../../types/cat7';
import type { TableHeaderProps, SortState } from '../../../types/table';
import DataTable from '../../common/DataTable';
import { SCROLL_ROOM } from '../../../utils/constants';

type Props = {
  header: TableHeaderProps[];
  activeSort: SortState;
  setActiveSort: (data: SortState) => void;
  data: ICat7Data[];
  tableRef?: RefObject<HTMLDivElement | null>;
  onScroll: UIEventHandler<HTMLDivElement>;
};

const Table = ({
  header,
  activeSort,
  setActiveSort,
  data,
  tableRef,
  onScroll,
}: Props) => {
  const { loading, hasMore } = useAppSelector((state) => state.category.cat7);

  return (
    <DataTable
      header={header}
      data={data}
      loading={loading}
      activeSort={activeSort}
      onSortChange={setActiveSort}
      tableRef={tableRef}
      onScroll={onScroll}
      className={hasMore && data.length > 0 ? SCROLL_ROOM : undefined}
    />
  );
};

export default Table;
