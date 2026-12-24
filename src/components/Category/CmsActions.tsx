import { useTranslation } from 'react-i18next';
import { CloudUpload, Eye } from 'lucide-react';
import Button from '../common/Button';
import ExcelIcon from '../../assets/images/excel-icon.png';
import { ACTION_BUTTON } from '../../utils/constants';

type Props = {
  cmsCount: number;
  /** The rows for CMS are still being read from ERP. */
  loadingFetch?: boolean;
  loadingCMS: boolean;
  loadingExcel: boolean;
  loadingPreview: boolean;
  onSendToCMS: () => void;
  onExportExcel: () => void;
  onPreviewPayload: () => void;
};

/** Buttons of the category search forms: preview, Excel export and Send to CMS. */
const CmsActions = ({
  cmsCount,
  loadingFetch = false,
  loadingCMS,
  loadingExcel,
  loadingPreview,
  onSendToCMS,
  onExportExcel,
  onPreviewPayload,
}: Props) => {
  const { t } = useTranslation();

  return (
    <>
      <Button
        label={
          loadingPreview ? t('common.loading') : t('common.preview_payload')
        }
        type="button"
        onClick={onPreviewPayload}
        variant="secondary"
        icon={Eye}
        className={ACTION_BUTTON}
        disabled={loadingPreview}
      />
      <Button
        label={loadingExcel ? t('common.loading') : t('main.export_excel_file')}
        type="button"
        onClick={onExportExcel}
        variant="excel"
        imgSrc={ExcelIcon}
        className={ACTION_BUTTON}
        disabled={loadingExcel}
      />
      <Button
        label={
          loadingFetch
            ? t('common.loading_erp')
            : loadingCMS
              ? t('common.loading')
              : `${t('main.send_to_CMS')} (${cmsCount})`
        }
        type="button"
        onClick={onSendToCMS}
        variant="cms"
        icon={CloudUpload}
        className={ACTION_BUTTON}
        disabled={loadingCMS || loadingFetch || cmsCount === 0}
      />
    </>
  );
};

export default CmsActions;
