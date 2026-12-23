import {
  useEffect,
  useMemo,
  useState,
  type RefObject,
  type UIEventHandler,
} from 'react';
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

  // The shade at the right edge says "there is more"; it stays left of the scrollbar.
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(false);

  useEffect(() => {
    const table = tableRef.current;
    if (!table) return;
    const observer = new ResizeObserver(() =>
      setScrollbarWidth(table.offsetWidth - table.clientWidth),
    );
    observer.observe(table);
    return () => observer.disconnect();
  }, [tableRef]);

  const handleScroll: UIEventHandler<HTMLDivElement> = (e) => {
    const { scrollLeft, clientWidth, scrollWidth } = e.currentTarget;
    setIsAtEnd(scrollLeft + clientWidth > scrollWidth - 8);
    onScroll(e);
  };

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
        // The header names this column after the sort field of the API.
        Weight_Unitkg: whole ? (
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
    <div className="relative flex h-[460px] flex-col overflow-hidden rounded-b-[22px] px-px pb-2 menu:h-auto menu:min-h-0 menu:flex-1">
      <DataTable
        header={header}
        data={rows}
        loading={loading}
        activeSort={activeSort}
        onSortChange={setActiveSort}
        tableRef={tableRef}
        onScroll={handleScroll}
        dateFields={['PurDate', 'RKDate']}
        className={`min-h-0! flex-1 rounded-none! border-0! ${hasMore && data.length > 0 ? SCROLL_ROOM : ''}`}
      />
      <span
        style={{ right: scrollbarWidth }}
        className={`pointer-events-none absolute top-0 bottom-2 z-10 w-12 bg-[linear-gradient(90deg,transparent,#123f39),linear-gradient(90deg,transparent,rgba(9,37,34,0.96))] bg-[size:100%_45px,100%_100%] bg-[position:0_0,0_45px] bg-no-repeat transition-opacity duration-200 motion-reduce:transition-none 2xl:w-[72px] ${isAtEnd ? 'opacity-0' : ''}`}
      />
    </div>
  );
};

export default Table;
