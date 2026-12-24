import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { FaTrash } from 'react-icons/fa';
import MasterDataTab from '../../../components/Category/MasterDataTab';
import ModalStyleAutoFill from '../../../components/Category/CategoryOneAndCategoryFour/StyleAutoFill/ModalStyleAutoFill';
import { Td } from '../../../components/common/Table';
import { ActionBtn, Spinner } from '../../../components/common/TableControls';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  deleteStyleAutoFill,
  getStyleAutoFill,
} from '../../../features/masterDataSlice';
import {
  type IStyleAutoFill,
  HEADER_STYLE_AUTO_FILL,
} from '../../../types/cat1andcat4';
import ConfirmDialog from '../../../utils/ConfirmDialog';
import { formatDate } from '../../../utils/formatDate';
import { toastResult } from '../../../utils/toastResult';

const SEARCH_FIELDS = [
  {
    state: 'PrefixOfMatCode',
    name: 'cat1andcat4.prefix_mat_code',
    placeholder: 'cat1andcat4.enter_prefix_mat_code',
  },
  {
    state: 'Style',
    name: 'cat1andcat4.style',
    placeholder: 'cat1andcat4.enter_style',
  },
];

const StyleAutoFill = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const data = useAppSelector((state) => state.masterData.styleAutoFill);
  const loading = useAppSelector((state) => state.masterData.loading);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<IStyleAutoFill | null>(null);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const item = deleteTarget;
    setDeleteTarget(null);
    setDeletingId(item.Id);
    try {
      const res = await dispatch(deleteStyleAutoFill({ id: item.Id }));
      toastResult(res);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <MasterDataTab
      header={HEADER_STYLE_AUTO_FILL}
      data={data}
      loading={loading}
      fetch={(sort) => dispatch(getStyleAutoFill(sort))}
      ImportModal={ModalStyleAutoFill}
      searchFields={SEARCH_FIELDS}
      renderRow={(item) => (
        <>
          <Td>{item.No}</Td>
          <Td>{item.PrefixOfMatCode}</Td>
          <Td>{item.Style}</Td>
          <Td>{item.CreatedBy}</Td>
          <Td>{formatDate(item.CreatedAt)}</Td>
          <Td>{item.UpdatedBy}</Td>
          <Td>{formatDate(item.UpdatedAt)}</Td>
          <Td>
            <ActionBtn
              title={t('common.delete')}
              tone="red"
              onClick={() => setDeleteTarget(item)}
              disabled={deletingId === item.Id}
            >
              {deletingId === item.Id ? (
                <Spinner className="border-red-400" />
              ) : (
                <FaTrash size={13} />
              )}
            </ActionBtn>
          </Td>
        </>
      )}
    >
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title={t('common.delete_confirm')}
        description={t('common.delete_prefix_confirm', {
          prefix: deleteTarget?.PrefixOfMatCode ?? '',
        })}
        confirmText={t('common.delete')}
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </MasterDataTab>
  );
};

export default StyleAutoFill;
