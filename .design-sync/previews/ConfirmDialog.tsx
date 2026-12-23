import { ConfirmDialog } from 'carbon-management-ui';

const noop = () => {};

export const Delete = () => (
  <ConfirmDialog
    isOpen
    title="Delete this item?"
    description={'Do you want to delete prefix "RM-204"?'}
    confirmText="Delete"
    variant="danger"
    onConfirm={noop}
    onCancel={noop}
  />
);

export const Warning = () => (
  <ConfirmDialog
    isOpen
    title="Send 24 records to CMS?"
    description="Records that were already sent for this period will be replaced."
    confirmText="Send to CMS"
    variant="warning"
    onConfirm={noop}
    onCancel={noop}
  />
);

export const Info = () => (
  <ConfirmDialog
    isOpen
    title="Sync from ERP?"
    description="The latest factory addresses will be loaded from ERP."
    confirmText="Sync"
    variant="info"
    onConfirm={noop}
    onCancel={noop}
  />
);
