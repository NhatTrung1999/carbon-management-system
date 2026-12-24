import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from '../../../components/common/PageLayout';
import TableFrame from '../../../components/common/TableFrame';
import Search, {
  type InfoFactoryFilter,
} from '../../../components/SystemSettings/InfoFactoryManagement/Search';
import Table from '../../../components/SystemSettings/InfoFactoryManagement/Table';
import { HEADER } from '../../../types/infofactorymanagement';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { getInfoFactory } from '../../../features/infofactorySlice';
import type { SortState } from '../../../types/table';

const InfoFactoryManagement = () => {
  const { infofactory } = useAppSelector((state) => state.infofactory);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const [activeSort, setActiveSort] = useState<SortState>({
    sortField: HEADER[0].state,
    sortOrder: 'asc',
  });

  const [filter, setFilter] = useState<InfoFactoryFilter>({
    companyName: '',
    city: '',
  });

  // Search and sort both reload through here, so neither drops the other.
  useEffect(() => {
    dispatch(getInfoFactory({ ...filter, ...activeSort }));
  }, [dispatch, filter, activeSort]);

  return (
    <PageLayout name={t('facinfo.info_factory_management')}>
      <Search onSearch={setFilter} />
      <TableFrame>
        <Table
          header={HEADER}
          data={infofactory}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
        />
      </TableFrame>
    </PageLayout>
  );
};

export default InfoFactoryManagement;
