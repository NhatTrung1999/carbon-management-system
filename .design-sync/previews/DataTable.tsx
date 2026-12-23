import { useState } from 'react';
import { DataTable } from 'carbon-management-ui';

const HEADER = [
  { name: 'cat5.waste_disposal_date', state: 'Date', sort: true },
  { name: 'cat5.waste_code', state: 'Code', sort: true, filterable: true },
  { name: 'cat5.vendor_name', state: 'Vendor', sort: true, filterable: true },
  { name: 'cat5.tkt_ton_km', state: 'Tkt', sort: true },
];
const ROWS = [
  { Date: '2026-10-02T00:00:00.000Z', Code: 'W-0301', Vendor: 'Sample Recycling Co.', Tkt: '22.08' },
  { Date: '2026-10-05T00:00:00.000Z', Code: 'W-0118', Vendor: 'Sample Waste Services', Tkt: '35.70' },
  { Date: '2026-10-09T00:00:00.000Z', Code: 'W-0301', Vendor: 'Sample Recycling Co.', Tkt: '19.32' },
  { Date: '2026-10-14T00:00:00.000Z', Code: 'W-0407', Vendor: 'Sample Environmental', Tkt: '11.55' },
  { Date: '2026-10-21T00:00:00.000Z', Code: 'W-0118', Vendor: 'Sample Waste Services', Tkt: '40.32' },
];

export const SortedWithFilters = () => {
  const [sort, setSort] = useState({ sortField: 'Date', sortOrder: 'asc' });
  return (
    <DataTable header={HEADER} data={ROWS} loading={false} activeSort={sort} onSortChange={setSort} dateFields={['Date']} />
  );
};

export const LoadingMore = () => (
  <DataTable
    header={HEADER}
    data={ROWS.slice(0, 3)}
    loading
    activeSort={{ sortField: 'Tkt', sortOrder: 'desc' }}
    onSortChange={() => {}}
    dateFields={['Date']}
  />
);

export const Empty = () => (
  <DataTable
    header={HEADER}
    data={[]}
    loading={false}
    activeSort={{ sortField: 'Date', sortOrder: 'asc' }}
    onSortChange={() => {}}
  />
);
