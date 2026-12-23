import { useState } from 'react';
import {
  ActionBtn,
  EditInput,
  EditSelect,
  FaEdit,
  FaSave,
  FaTimes,
  Table,
  Td,
} from 'carbon-management-ui';

const HEADER_BG = 'bg-[#636e61]/90 backdrop-blur-md';
const FACTORIES = [
  { id: 'F01', name: 'Sample Factory North', city: 'Northport', tel: '555-0142', updated: '2026-10-12' },
  { id: 'F02', name: 'Sample Factory South', city: 'Southbridge', tel: '555-0187', updated: '2026-10-08' },
  { id: 'F03', name: 'Sample Factory East', city: 'Eastfield', tel: '555-0113', updated: '2026-09-27' },
  { id: 'F04', name: 'Sample Factory West', city: 'Westhaven', tel: '555-0166', updated: '2026-09-19' },
];

export const SelectableRows = () => {
  const [active, setActive] = useState<string | null>('F02');
  const [sort, setSort] = useState({ sortField: 'id', sortOrder: 'asc' });
  return (
    <Table
      header={[
        { name: 'facinfo.comid', state: 'id', sort: true },
        { name: 'facinfo.com_name', state: 'name', sort: true },
        { name: 'facinfo.city', state: 'city', sort: true, filterable: true },
        { name: 'facinfo.tel', state: 'tel', sort: false },
        { name: 'facinfo.updated_date', state: 'updated', sort: true },
      ]}
      data={FACTORIES}
      loading={false}
      activeSort={sort}
      onSortChange={setSort}
      headerClassName={HEADER_BG}
      onRowClick={(row) => setActive(row.id === active ? null : row.id)}
      rowClassName={(row) =>
        `cursor-pointer ${
          active === row.id
            ? 'bg-emerald-400/10 ring-1 ring-inset ring-emerald-400/20'
            : 'hover:bg-white/[0.04]'
        }`
      }
      renderRow={(row) => (
        <>
          <Td>{row.id}</Td>
          <Td>{row.name}</Td>
          <Td>{row.city}</Td>
          <Td>{row.tel}</Td>
          <Td>{row.updated}</Td>
        </>
      )}
    />
  );
};

const STAFF = [
  { id: '100241', dept: 'Production Line 3', address: '88 Harbour Street', mode: 'Motorcycle' },
  { id: '100312', dept: 'Quality Control', address: '15 Garden Street', mode: 'Company shuttle bus' },
  { id: '100457', dept: 'Warehouse', address: '204 Station Road', mode: 'Bicycle' },
];

export const InlineEditing = () => {
  const [draft, setDraft] = useState(STAFF[1]);
  return (
    <Table
      header={[
        { name: 'dataHRCollecMod.id', state: 'id', sort: false },
        { name: 'dataHRCollecMod.department', state: 'dept', sort: false },
        { name: 'dataHRCollecMod.current_address', state: 'address', sort: false },
        { name: 'dataHRCollecMod.transport_method', state: 'mode', sort: false },
        { name: 'dataHRCollecMod.action', state: 'Action', sort: false },
      ]}
      data={STAFF}
      loading={false}
      headerClassName={HEADER_BG}
      rowClassName={(row) => (row.id === draft.id ? 'bg-emerald-400/[0.04]' : undefined)}
      renderRow={(row) => {
        const editing = row.id === draft.id;
        return (
          <>
            <Td>{row.id}</Td>
            <Td>{row.dept}</Td>
            <Td>
              {editing ? (
                <EditInput name="address" value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} />
              ) : (
                row.address
              )}
            </Td>
            <Td>
              {editing ? (
                <EditSelect
                  name="mode"
                  value={draft.mode}
                  options={['Walking', 'Bicycle', 'Motorcycle', 'Bus', 'Company shuttle bus']}
                  onChange={(e) => setDraft({ ...draft, mode: e.target.value })}
                />
              ) : (
                row.mode
              )}
            </Td>
            <Td>
              <div className="flex items-center gap-1.5">
                {editing ? (
                  <>
                    <ActionBtn title="Save" tone="emerald" onClick={() => {}}>
                      <FaSave size={13} />
                    </ActionBtn>
                    <ActionBtn title="Cancel" tone="red" onClick={() => {}}>
                      <FaTimes size={13} />
                    </ActionBtn>
                  </>
                ) : (
                  <ActionBtn title="Edit" tone="blue" onClick={() => {}}>
                    <FaEdit size={13} />
                  </ActionBtn>
                )}
              </div>
            </Td>
          </>
        );
      }}
    />
  );
};

export const GroupedHeader = () => (
  <Table
    header={[
      { name: 'cat1andcat4.purchase_order', state: 'po', sort: false },
      { name: 'cat1andcat4.material_no', state: 'material', sort: false },
      {
        name: 'Ton-Kilometers',
        state: 'tkm',
        sort: false,
        children: [
          { name: 'Land', state: 'land', sort: false },
          { name: 'Sea', state: 'sea', sort: false },
          { name: 'Air', state: 'air', sort: false },
        ],
      },
    ]}
    data={[
      { po: 'PO-260914', material: 'RM-20418', land: '14.2', sea: '1,820.6', air: '0' },
      { po: 'PO-260921', material: 'RM-20733', land: '9.8', sea: '0', air: '312.4' },
      { po: 'PO-261003', material: 'RM-21006', land: '21.5', sea: '2,406.1', air: '0' },
    ]}
    loading={false}
    headerClassName={HEADER_BG}
    renderRow={(row) => (
      <>
        <Td>{row.po}</Td>
        <Td>{row.material}</Td>
        <Td>{row.land}</Td>
        <Td>{row.sea}</Td>
        <Td>{row.air}</Td>
      </>
    )}
  />
);

export const FirstLoad = () => (
  <Table
    header={[
      { name: 'facinfo.comid', state: 'id', sort: false },
      { name: 'facinfo.com_name', state: 'name', sort: false },
      { name: 'facinfo.city', state: 'city', sort: false },
    ]}
    data={[]}
    loading
    maxHeight="h-[260px]"
    headerClassName={HEADER_BG}
    renderRow={() => null}
  />
);
