import {
  ActionBtn,
  FaEdit,
  FaSave,
  FaSync,
  FaTimes,
  FaTrash,
  Spinner,
} from 'carbon-management-ui';

const noop = () => {};

export const Tones = () => (
  <div className="flex items-center gap-1.5">
    <ActionBtn title="Save" tone="emerald" onClick={noop}>
      <FaSave size={14} />
    </ActionBtn>
    <ActionBtn title="Sync" tone="amber" onClick={noop}>
      <FaSync size={13} />
    </ActionBtn>
    <ActionBtn title="Edit" tone="blue" onClick={noop}>
      <FaEdit size={13} />
    </ActionBtn>
    <ActionBtn title="Delete" tone="red" onClick={noop}>
      <FaTrash size={13} />
    </ActionBtn>
  </div>
);

export const EditingRow = () => (
  <div className="flex items-center gap-1.5">
    <ActionBtn title="Save" tone="emerald" onClick={noop}>
      <FaSave size={14} />
    </ActionBtn>
    <ActionBtn title="Cancel" tone="red" onClick={noop}>
      <FaTimes size={14} />
    </ActionBtn>
  </div>
);

export const Busy = () => (
  <div className="flex items-center gap-1.5">
    <ActionBtn title="Sync" tone="amber" onClick={noop} disabled>
      <Spinner className="border-amber-400" />
    </ActionBtn>
    <ActionBtn title="Edit" tone="blue" onClick={noop}>
      <FaEdit size={13} />
    </ActionBtn>
    <ActionBtn title="Delete" tone="red" onClick={noop} disabled>
      <FaTrash size={13} />
    </ActionBtn>
  </div>
);
