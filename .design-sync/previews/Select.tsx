import { useEffect, useRef, useState } from 'react';
import { Select } from 'carbon-management-ui';

const FACTORIES = [
  { name: '樂億 - LYV', value: 'LYV' },
  { name: '樂億II - LHG', value: 'LHG' },
  { name: '億春B - LVL', value: 'LVL' },
  { name: '昌億 - LYM', value: 'LYM' },
  { name: '億福 - LYF', value: 'LYF' },
  { name: 'Jiazhi-1', value: 'JAZ' },
  { name: 'Jiazhi-2', value: 'JZS' },
];
const TRIPS = [
  { name: 'Round trip', value: 'round' },
  { name: 'One-way', value: 'one-way' },
];
const GRID = 'grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(200px,220px))]';

export const SearchFields = () => {
  const [factory, setFactory] = useState('ALL');
  const [trip, setTrip] = useState('round');
  return (
    <div className={GRID}>
      <Select label="Factory" name="factory" value={factory} onChange={(e) => setFactory(e.target.value)} options={FACTORIES} isShowAllSelect showAllSelect />
      <Select label="Trip type" name="trip" value={trip} onChange={(e) => setTrip(e.target.value)} options={TRIPS} />
    </div>
  );
};

export const States = () => (
  <div className={GRID}>
    <Select label="Factory" name="empty" options={FACTORIES} />
    <Select label="Factory" name="error" options={FACTORIES} helperText="Please do not leave it blank!" />
    <Select label="Factory" name="locked" value="LYV" options={FACTORIES} readOnly />
  </div>
);

export const Open = () => {
  const box = useRef<HTMLDivElement>(null);
  const [factory, setFactory] = useState('LHG');
  useEffect(() => box.current?.querySelector('button')?.click(), []);
  return (
    <div ref={box} className="w-[240px]" style={{ minHeight: 370 }}>
      <Select label="Factory" name="factory" value={factory} onChange={(e) => setFactory(e.target.value)} options={FACTORIES} isShowAllSelect />
    </div>
  );
};
