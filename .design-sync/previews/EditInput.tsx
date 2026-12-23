import { useState } from 'react';
import { ActionBtn, EditInput, FaSave, FaTimes } from 'carbon-management-ui';

export const Editing = () => {
  const [address, setAddress] = useState('Lot 12, Riverside Industrial Park');
  return (
    <div className="w-[320px]">
      <EditInput name="DefaultAddress" value={address} onChange={(e) => setAddress(e.target.value)} />
    </div>
  );
};

export const InlineRowEdit = () => {
  const [address, setAddress] = useState('88 Harbour Street');
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-white/90">F01</span>
      <EditInput name="CurrentAddress" value={address} onChange={(e) => setAddress(e.target.value)} />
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
