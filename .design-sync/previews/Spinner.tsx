import { ActionBtn, Spinner } from 'carbon-management-ui';

export const Colors = () => (
  <div className="flex items-center gap-4">
    <Spinner className="border-emerald-400" />
    <Spinner className="border-amber-400" />
    <Spinner className="border-red-400" />
    <Spinner className="border-white/70" />
  </div>
);

export const InsideActionBtn = () => (
  <div className="flex items-center gap-1.5">
    <ActionBtn title="Sync" tone="amber" onClick={() => {}} disabled>
      <Spinner className="border-amber-400" />
    </ActionBtn>
    <ActionBtn title="Delete" tone="red" onClick={() => {}} disabled>
      <Spinner className="border-red-400" />
    </ActionBtn>
  </div>
);

export const WithText = () => (
  <p className="flex items-center gap-2 text-sm text-white/70">
    <Spinner className="border-emerald-400" />
    Loading from ERP...
  </p>
);
