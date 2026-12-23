import { useEffect, useRef, useState } from 'react';
import { Input } from 'carbon-management-ui';

const GRID = 'grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(200px,220px))]';

export const SearchFields = () => {
  const [v, setV] = useState({ dateFrom: '2026-10-01', dateTo: '2026-10-31', staffId: '' });
  const change = (e: React.ChangeEvent<HTMLInputElement>) =>
    setV((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  return (
    <div className={GRID}>
      <Input label="Date From" type="date" name="dateFrom" value={v.dateFrom} onChange={change} />
      <Input label="Date To" type="date" name="dateTo" value={v.dateTo} onChange={change} />
      <Input label="Staff ID" type="text" name="staffId" value={v.staffId} onChange={change} placeholder="Enter staff ID" />
    </div>
  );
};

export const States = () => (
  <div className={GRID}>
    <Input label="Company Name" type="text" name="company" value="Sample Recycling Co." onChange={() => {}} />
    <Input label="Account No" type="text" name="account" value="" onChange={() => {}} helperText="Please do not leave it blank!" />
    <Input label="Factory Code" type="text" name="code" value="LYV" readonly />
    <Input label="Created User" type="text" name="user" value="System" disabled />
  </div>
);

export const CalendarOpen = () => {
  const box = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState('2026-10-15');
  useEffect(() => box.current?.querySelector('button')?.click(), []);
  return (
    <div ref={box} className="w-[300px]" style={{ minHeight: 470 }}>
      <Input label="Document Date" type="date" name="documentDate" value={date} onChange={(e) => setDate(e.target.value)} />
    </div>
  );
};
