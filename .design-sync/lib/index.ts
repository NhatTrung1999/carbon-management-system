// Library entry for /design-sync. The app has no library build of its own, so
// this file names what the design system exports. Every component is the real one
// from src/ - never add a component here that does not exist in the app.
import './styles.css';
import './i18n';

// Components
export { default as Button } from '../../src/components/common/Button';
export { default as Input } from '../../src/components/common/Input';
export { default as Select } from '../../src/components/common/Select';
export { default as Checkbox } from '../../src/components/common/Checkbox';
export { default as Breadcrumb } from '../../src/components/common/Breadcrumb';
export { default as Loading } from '../../src/components/common/Loading';
export { default as Table, Td } from '../../src/components/common/Table';
export { default as DataTable } from '../../src/components/common/DataTable';
export {
  EditInput,
  EditSelect,
  ActionBtn,
  Spinner,
} from '../../src/components/common/TableControls';
export { default as ConfirmDialog } from '../../src/utils/ConfirmDialog';

// What the components need around them, or are given by the app.
export { MemoryRouter } from 'react-router';
export { default as i18n } from 'i18next';
export { FaSave, FaTimes, FaSync, FaEdit, FaTrash } from 'react-icons/fa';
export { default as excelIconUrl } from '../../src/assets/images/excel-icon.png';
export { default as sendToCmsIconUrl } from '../../src/assets/images/send-to-CMS.png';
export { default as logoUrl } from '../../src/assets/images/logo.png';
