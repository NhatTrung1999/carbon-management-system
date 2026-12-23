import { useState } from 'react';
import { ActionBtn, EditSelect, FaSave, FaTimes } from 'carbon-management-ui';

const TRANSPORT = ['Walking', 'Bicycle', 'Electric motorcycle', 'Motorcycle', 'Car', 'Bus', 'Company shuttle bus'];

export const Selected = () => {
  const [mode, setMode] = useState('Company shuttle bus');
  return (
    <div className="w-[240px]">
      <EditSelect name="TransportationMethod" value={mode} options={TRANSPORT} onChange={(e) => setMode(e.target.value)} />
    </div>
  );
};

export const InlineRowEdit = () => {
  const [mode, setMode] = useState('Electric motorcycle');
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-white/90">Production Line 3</span>
      <EditSelect name="TransportationMethod" value={mode} options={TRANSPORT} onChange={(e) => setMode(e.target.value)} />
      <div className="flex items-center gap-1.5">
        <ActionBtn title="Save" tone="emerald" onClick={() => {}}>
          <FaSave size={13} />
        </ActionBtn>
        <ActionBtn title="Cancel" tone="red" onClick={() => {}}>
          <FaTimes size={13} />
        </ActionBtn>
      </div>
    </div>
  );
};
