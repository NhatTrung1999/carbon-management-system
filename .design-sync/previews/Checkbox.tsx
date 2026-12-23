import { useState } from 'react';
import { Checkbox } from 'carbon-management-ui';

export const States = () => (
  <div className="flex flex-wrap gap-3">
    <Checkbox id="matched" title="Matched" checked onChange={() => {}} />
    <Checkbox id="missing" title="Missing" checked={false} onChange={() => {}} />
  </div>
);

export const FilterGroup = () => {
  const [on, setOn] = useState<Record<string, boolean>>({ usage: true, departure: true });
  const fields = [
    ['usage', 'Qty.(Usage)'],
    ['unitWeight', 'Unit Weight'],
    ['weight', 'Weight (Unit: Kg)'],
    ['departure', 'Departure'],
  ];
  return (
    <div className="flex flex-wrap gap-3">
      {fields.map(([id, title]) => (
        <Checkbox
          key={id}
          id={id}
          name={id}
          title={title}
          checked={Boolean(on[id])}
          onChange={(e) => setOn((prev) => ({ ...prev, [id]: e.target.checked }))}
        />
      ))}
    </div>
  );
};
