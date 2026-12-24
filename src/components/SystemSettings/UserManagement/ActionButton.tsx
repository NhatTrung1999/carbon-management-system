import { useTranslation } from 'react-i18next';
import { Pencil, Trash2, UserPlus } from 'lucide-react';
import Button from '../../common/Button';
import { ACTION_BUTTON } from '../../../utils/constants';

interface Props {
  handleAddUser: () => void;
  handleEditUser: () => void;
  handleDeleteUser: () => void;
}

const ActionButton = ({
  handleAddUser,
  handleEditUser,
  handleDeleteUser,
}: Props) => {
  const { t } = useTranslation();

  return (
    <>
      <Button
        label={t('main.add')}
        type="button"
        variant="secondary"
        icon={UserPlus}
        className={ACTION_BUTTON}
        onClick={handleAddUser}
      />
      <Button
        label={t('main.edit')}
        type="button"
        variant="secondary"
        icon={Pencil}
        className={ACTION_BUTTON}
        onClick={handleEditUser}
      />
      <Button
        label={t('main.delete')}
        type="button"
        variant="danger"
        icon={Trash2}
        className={ACTION_BUTTON}
        onClick={handleDeleteUser}
      />
    </>
  );
};

export default ActionButton;
