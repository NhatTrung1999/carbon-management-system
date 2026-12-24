import { useState } from 'react';

import Table from '../../../components/SystemSettings/HRModule/Table';
import PageLayout from '../../../components/common/PageLayout';
import TableFrame from '../../../components/common/TableFrame';
import Search from '../../../components/SystemSettings/HRModule/Search';
import { HEADER, type IHRModule } from '../../../types/hrmodule';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  fetchHRModule,
  resetDataHRModule,
  updateHRModule,
} from '../../../features/hrmoduleSlice';
import { getInitialDateFrom, todayLocal } from '../../../utils/formatDate';
import { Toast } from '../../../utils/Toast';
import { useInfiniteList } from '../../../hooks/useInfiniteList';
import i18n from '../../../i18n';

const HRModule = () => {
  const { t } = useTranslation();

  const [dateFrom, setDateFrom] = useState<string>(getInitialDateFrom());
  const [dateTo, setDateTo] = useState<string>(todayLocal());

  const [fullName, setFullName] = useState<string>('');
  const [id, setId] = useState<string>('');
  const [department, setDepartment] = useState<string>('');
  const [joinDateFrom, setJoinDateFrom] = useState<string>('');
  const [joinDateTo, setJoinDateTo] = useState<string>('');

  const {
    items: hrmodule,
    page,
    loading,
    hasMore,
  } = useAppSelector((state) => state.hrmodule.list);

  const dispatch = useAppDispatch();

  const { tableRef, activeSort, setActiveSort, onScroll } = useInfiniteList({
    initialSort: { sortField: HEADER[0].state, sortOrder: 'asc' },
    page,
    loading,
    hasMore,
    reset: () => dispatch(resetDataHRModule()),
    fetchPage: (page, sort) =>
      dispatch(
        fetchHRModule({
          dateFrom,
          dateTo,
          fullName,
          id,
          department:
            department.toLowerCase().trim() === 'all' ? '' : department,
          joinDateFrom,
          joinDateTo,
          page,
          ...sort,
        }),
      ),
  });

  const handleUpdateRow = async (updatedItem: IHRModule) => {
    try {
      await dispatch(
        updateHRModule({
          id: updatedItem.ID,
          currentAddress: updatedItem.CurrentAddress,
          transportationMethod: updatedItem.TransportationMethod,
        }),
      ).unwrap();
    } catch {
      Toast.fire({ icon: 'error', title: i18n.t('common.update_failed') });
    }
  };

  return (
    <PageLayout name={t('dataHRCollecMod.dataCollection_HR_Module')}>
      <Search
        activeSort={activeSort}
        dateFrom={dateFrom}
        dateTo={dateTo}
        fullName={fullName}
        id={id}
        department={department}
        joinDateFrom={joinDateFrom}
        joinDateTo={joinDateTo}
        setDateFrom={setDateFrom}
        setDateTo={setDateTo}
        setFullName={setFullName}
        setId={setId}
        setDepartment={setDepartment}
        setJoinDateFrom={setJoinDateFrom}
        setJoinDateTo={setJoinDateTo}
      />
      <TableFrame>
        <Table
          header={HEADER}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          data={hrmodule}
          tableRef={tableRef}
          onScroll={onScroll}
          onSave={handleUpdateRow}
        />
      </TableFrame>
    </PageLayout>
  );
};

export default HRModule;
