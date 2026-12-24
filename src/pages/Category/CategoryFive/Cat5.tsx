import { useState } from 'react';
import Search from '../../../components/Category/CategoryFive/Search';
import Table from '../../../components/Category/CategoryFive/Table';
import TableFrame from '../../../components/common/TableFrame';
import { HEADER } from '../../../types/cat5';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { getDataCat5, resetDataCat5 } from '../../../features/categorySlice';
import { fetchDataAutoSendCMSCat5 } from '../../../features/autosendcmsSlice';
import { todayLocal } from '../../../utils/formatDate';
import { useInfiniteList } from '../../../hooks/useInfiniteList';
import { DEFAULT_FACTORY } from '../../../utils/constants';

const Cat5 = () => {
  const [dateFrom, setDateFrom] = useState<string>(todayLocal());
  const [dateTo, setDateTo] = useState<string>(todayLocal());

  const [factory, setFactory] = useState<string>(DEFAULT_FACTORY);
  const [dockey, setDockey] = useState<string>('3.6');
  const [loadingFetch, setLoadingFetch] = useState<boolean>(false);

  const {
    items: cat5,
    page,
    loading,
    hasMore,
  } = useAppSelector((state) => state.category.cat5);
  const dispatch = useAppDispatch();

  const { tableRef, activeSort, setActiveSort, onScroll } = useInfiniteList({
    initialSort: { sortField: HEADER[0].state, sortOrder: 'asc' },
    page,
    loading,
    hasMore,
    reset: () => dispatch(resetDataCat5()),
    fetchPage: (page, sort) =>
      dispatch(
        getDataCat5({
          dateFrom,
          dateTo,
          factory,
          page,
          ...sort,
        }),
      ),
    onFirstLoad: () => {
      setLoadingFetch(true);
      dispatch(
        fetchDataAutoSendCMSCat5({
          dateFrom,
          dateTo,
          factory,
          dockey,
        }),
      ).finally(() => setLoadingFetch(false));
    },
  });

  return (
    <>
      <Search
        activeSort={activeSort}
        dateFrom={dateFrom}
        setDateFrom={setDateFrom}
        dateTo={dateTo}
        setDateTo={setDateTo}
        factory={factory}
        setFactory={setFactory}
        dockey={dockey}
        setDockey={setDockey}
        loadingFetch={loadingFetch}
        setLoadingFetch={setLoadingFetch}
      />
      <TableFrame>
        <Table
          header={HEADER}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          data={cat5}
          tableRef={tableRef}
          onScroll={onScroll}
        />
      </TableFrame>
    </>
  );
};

export default Cat5;
