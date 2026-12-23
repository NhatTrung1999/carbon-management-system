import { Button, excelIconUrl, sendToCmsIconUrl } from 'carbon-management-ui';

export const Variants = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button label="Save" />
    <Button label="Cancel" variant="secondary" />
    <Button label="Delete" variant="danger" />
    <Button label="Search" variant="search" />
    <Button label="Export Excel file" variant="excel" imgSrc={excelIconUrl} />
    <Button label="Send to CMS (24)" variant="cms" imgSrc={sendToCmsIconUrl} />
  </div>
);

export const SearchFormActions = () => (
  <div className="flex flex-wrap items-center gap-2">
    <Button label="Search" type="submit" variant="search" />
    <Button label="Send to CMS (24)" variant="cms" imgSrc={sendToCmsIconUrl} />
    <Button label="Export Excel file" variant="excel" imgSrc={excelIconUrl} />
  </div>
);

export const DialogActions = () => (
  <div className="flex gap-2">
    <Button label="Close" variant="secondary" />
    <Button label="Import" />
  </div>
);

export const Disabled = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button label="Saving..." disabled />
    <Button label="Cancel" variant="secondary" disabled />
    <Button label="Delete" variant="danger" disabled />
    <Button label="Loading..." variant="excel" imgSrc={excelIconUrl} disabled />
    <Button label="Send to CMS (0)" variant="cms" imgSrc={sendToCmsIconUrl} disabled />
  </div>
);
