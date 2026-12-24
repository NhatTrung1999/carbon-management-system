import { useMemo, type RefObject, type UIEventHandler } from 'react';
import { useAppSelector } from '../../../app/hooks';
import type { ICat1AndCat4Data } from '../../../types/cat1andcat4';
import type { TableHeaderProps, SortState } from '../../../types/table';
import DataTable from '../../common/DataTable';
import { SCROLL_ROOM } from '../../../utils/constants';

type Props = {
  header: TableHeaderProps[];
  activeSort: SortState;
  setActiveSort: (data: SortState) => void;
  data: ICat1AndCat4Data[];
  tableRef: RefObject<HTMLDivElement | null>;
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
  const { loading, hasMore } = useAppSelector(
    (state) => state.category.cat1andcat4,
  );

  const rows = useMemo(() => {
    // The weights line up on the decimal point, so a very small one stands out.
    const weights = data.map((item) =>
      String(item.WeightUnitkg ?? '').split('.'),
    );
    const decimals = Math.max(
      ...weights.map(([, digits]) => digits?.length ?? 0),
    );

    return data.map((item, i) => {
      const [whole, digits] = weights[i];
      return {
        ...item,
        No: <span className="text-white/66">{item.No}</span>,
        WeightUnitkg: whole ? (
          <>
            {whole}
            <span
              className="inline-block text-left"
              style={{ width: decimals ? `${decimals * 0.58 + 0.2}em` : 0 }}
            >
              {digits && `.${digits}`}
            </span>
          </>
        ) : null,
      };
    });
  }, [data]);

  return (
    <DataTable
      header={header}
      data={rows}
      loading={loading}
      activeSort={activeSort}
      onSortChange={setActiveSort}
      tableRef={tableRef}
      onScroll={onScroll}
      dateFields={['PurDate', 'RKDate']}
      className={hasMore && data.length > 0 ? SCROLL_ROOM : undefined}
    />
  );
};

export default Table;
