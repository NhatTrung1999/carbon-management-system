import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageLayout from '../../../components/common/PageLayout';
import TableFrame from '../../../components/common/TableFrame';
import Table from '../../../components/SystemSettings/UserManagement/Table';
import Search, {
  type UserFilter,
} from '../../../components/SystemSettings/UserManagement/Search';
import ActionButton from '../../../components/SystemSettings/UserManagement/ActionButton';
import ModalUser from '../../../components/SystemSettings/UserManagement/ModalUser';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { deleteUser, getSearch } from '../../../features/userSlice';
import { HEADER, type IUserManagement } from '../../../types/users';
import { Toast } from '../../../utils/Toast';
import { toastResult } from '../../../utils/toastResult';
import ConfirmDialog from '../../../utils/ConfirmDialog';
import type { SortState } from '../../../types/table';
import i18n from '../../../i18n';

// ─── Types ───────────────────────────────────────────────────────────────────

type Mode = 'add' | 'edit';

// ─── Component ───────────────────────────────────────────────────────────────

const UserManagement = () => {
  const { users } = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('add');
  const [activeRow, setActiveRow] = useState<string | null>(null);
  const [item, setItem] = useState<IUserManagement | null>(null);
  const [activeSort, setActiveSort] = useState<SortState>({
    sortField: HEADER[0].state,
    sortOrder: 'asc',
  });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [filter, setFilter] = useState<UserFilter>({ userid: '', name: '' });

  // Search and sort both reload through here, so neither drops the other.
  useEffect(() => {
    dispatch(getSearch({ ...filter, ...activeSort }));
  }, [dispatch, filter, activeSort]);

  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleAdd = () => {
    setItem(null);
    setActiveRow(null);
    setMode('add');
    setIsOpen(true);
  };

  const handleEdit = () => {
    if (!activeRow)
      return Toast.fire({
        icon: 'warning',
        title: i18n.t('common.choose_row'),
      });
    setMode('edit');
    setIsOpen(true);
  };

  const handleDelete = () => {
    if (!activeRow)
      return Toast.fire({
        icon: 'warning',
        title: i18n.t('common.choose_row'),
      });
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    setConfirmOpen(false);
    const result = await dispatch(deleteUser(item?.ID as string));
    if (!deleteUser.fulfilled.match(result)) {
      toastResult(result);
      return;
    }
    Toast.fire({ icon: 'success', title: i18n.t('common.deleted_success') });
  };

  return (
    <PageLayout name={t('usermmt.user_management')}>
      <Search
        onSearch={setFilter}
        actions={
          <ActionButton
            handleAddUser={handleAdd}
            handleEditUser={handleEdit}
            handleDeleteUser={handleDelete}
          />
        }
      />
      <TableFrame>
        <Table
          header={HEADER}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          data={users}
          activeRow={activeRow}
          setActiveRow={setActiveRow}
          setItem={setItem}
        />
      </TableFrame>
      <ModalUser
        mode={mode}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        item={item}
      />
      <ConfirmDialog
        isOpen={confirmOpen}
        title={t('common.delete_confirm')}
        confirmText={t('common.delete')}
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </PageLayout>
  );
};

export default UserManagement;
