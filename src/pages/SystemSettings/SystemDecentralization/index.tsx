import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck } from 'lucide-react';
import Button from '../../../components/common/Button';
import Checkbox from '../../../components/common/Checkbox';
import Input from '../../../components/common/Input';
import PageLayout from '../../../components/common/PageLayout';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { getSearch } from '../../../features/userSlice';
import type { IUserManagement } from '../../../types/users';
import { ACTION_BUTTON } from '../../../utils/constants';
import { MENU_SIDEBAR } from '../../../utils/menu';
import usersApi from '../../../api/users';
import { Toast } from '../../../utils/Toast';
import i18n from '../../../i18n';

type ModuleOption = {
  group: string;
  label: string;
  path: string;
};

const moduleOptions: ModuleOption[] = MENU_SIDEBAR.flatMap((group) =>
  group.sidebarItem.map((item) => ({
    group: group.name,
    label: item.text,
    path: item.path,
  })),
);

const allModulePaths = moduleOptions.map((item) => item.path);

const SystemDecentralization = () => {
  const dispatch = useAppDispatch();
  const { users } = useAppSelector((state) => state.user);
  const { user } = useAppSelector((state) => state.auth);
  const { t } = useTranslation();

  const [keyword, setKeyword] = useState('');
  const [selectedUser, setSelectedUser] = useState<IUserManagement | null>(
    null,
  );
  const [selectedPaths, setSelectedPaths] = useState<string[]>([]);
  const [configured, setConfigured] = useState(false);
  const [loadingPermission, setLoadingPermission] = useState(false);
  const [saving, setSaving] = useState(false);
  // The user on screen; replies about another user are ignored.
  const shownUserID = useRef<string | null>(null);

  const filteredUsers = useMemo(() => {
    const value = keyword.toLowerCase().trim();
    if (!value) return users;
    return users.filter((item) =>
      [item.UserID, item.Name, item.Email, item.Role]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(value)),
    );
  }, [keyword, users]);

  const selectedSet = useMemo(() => new Set(selectedPaths), [selectedPaths]);

  useEffect(() => {
    dispatch(
      getSearch({
        sortField: 'UserID',
        sortOrder: 'asc',
      }),
    );
  }, [dispatch]);

  const loadPermissions = async (item: IUserManagement) => {
    shownUserID.current = item.UserID;
    setSelectedUser(item);
    setLoadingPermission(true);
    try {
      const res = await usersApi.getModulePermissions(item.UserID);
      if (shownUserID.current !== item.UserID) return;
      setConfigured(res.permissionsConfigured);
      setSelectedPaths(res.modulePermissions);
    } catch {
      if (shownUserID.current !== item.UserID) return;
      // Nobody stays chosen, so the boxes of the previous user cannot be saved for this one.
      shownUserID.current = null;
      setSelectedUser(null);
      setSelectedPaths([]);
      Toast.fire({
        icon: 'error',
        title: i18n.t('common.load_permissions_failed'),
      });
    } finally {
      if ([item.UserID, null].includes(shownUserID.current)) {
        setLoadingPermission(false);
      }
    }
  };

  const togglePath = (path: string) => {
    setSelectedPaths((current) =>
      current.includes(path)
        ? current.filter((item) => item !== path)
        : [...current, path],
    );
  };

  const toggleGroup = (groupName: string) => {
    const groupPaths = moduleOptions
      .filter((item) => item.group === groupName)
      .map((item) => item.path);
    const allChecked = groupPaths.every((path) => selectedSet.has(path));

    setSelectedPaths((current) => {
      const next = new Set(current);
      groupPaths.forEach((path) => {
        if (allChecked) next.delete(path);
        else next.add(path);
      });
      return Array.from(next);
    });
  };

  const handleSelectAll = () => setSelectedPaths(allModulePaths);
  const handleClearAll = () => setSelectedPaths([]);

  const handleSave = async () => {
    if (!selectedUser) {
      Toast.fire({ icon: 'warning', title: i18n.t('common.choose_user') });
      return;
    }

    setSaving(true);
    try {
      const res = await usersApi.updateModulePermissions(
        selectedUser.UserID,
        selectedPaths,
        allModulePaths,
        user?.UserID,
      );
      if (shownUserID.current === selectedUser.UserID) {
        setConfigured(res.permissionsConfigured);
        setSelectedPaths(res.modulePermissions);
      }
      Toast.fire({ icon: 'success', title: i18n.t('common.saved_success') });
    } catch {
      Toast.fire({
        icon: 'error',
        title: i18n.t('common.save_permissions_failed'),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageLayout name={t('system_decentral.system_decentralization')}>
      <div className="relative flex min-w-0 flex-col menu:min-h-0 menu:flex-1 menu:flex-row">
        {/* Users */}
        <div className="flex min-w-0 shrink-0 flex-col border-b border-white/10 menu:w-[290px] menu:border-r menu:border-b-0">
          <div className="shrink-0 px-4 pt-[18px] pb-3">
            <Input
              label={t('system_decentral.user')}
              name="keyword"
              type="text"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder={t('system_decentral.search_user')}
            />
          </div>

          <div className="scrollbar-thin-emerald h-[240px] overflow-auto px-2.5 pb-2.5 menu:h-auto menu:min-h-0 menu:flex-1">
            {filteredUsers.map((item) => (
              <button
                key={item.ID}
                type="button"
                aria-pressed={selectedUser?.ID === item.ID}
                onClick={() => loadPermissions(item)}
                className="flex min-h-14 w-full cursor-pointer flex-col justify-center rounded-[14px] px-3.5 py-2 text-left text-white transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300/70 not-aria-pressed:hover:bg-white/7 aria-pressed:bg-emerald-300/16"
              >
                <span className="flex w-full items-center justify-between gap-3">
                  <span className="truncate text-sm font-semibold">
                    {item.UserID}
                  </span>
                  <span className="shrink-0 rounded-full bg-white/8 px-2 py-0.5 text-[11px] font-semibold text-white/80">
                    {item.Role}
                  </span>
                </span>
                <span className="w-full truncate text-[12.5px] text-white/70">
                  {item.Name || item.Email}
                </span>
              </button>
            ))}

            {filteredUsers.length === 0 && (
              <div className="px-3 py-10 text-center text-sm text-white/62">
                {t('system_decentral.no_users')}
              </div>
            )}
          </div>
        </div>

        {/* Modules the chosen user can open */}
        <div className="flex min-w-0 flex-col menu:min-h-0 menu:flex-1">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-white/10 px-4 py-4 menu:px-6 menu:pt-[18px]">
            <div className="min-w-0">
              <h2 className="flex items-center gap-2 text-lg leading-snug font-bold text-white">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-emerald-300"
                />
                {selectedUser
                  ? `${selectedUser.UserID} - ${selectedUser.Name}`
                  : t('system_decentral.choose_user')}
              </h2>
              <p className="mt-1 text-[13.5px] text-white/74">
                {selectedUser
                  ? configured
                    ? t('system_decentral.modules_enabled', {
                        enabled: selectedPaths.length,
                        total: allModulePaths.length,
                      })
                    : t('system_decentral.default_rules')
                  : t('system_decentral.select_user_hint')}
              </p>
            </div>

            <div className="flex flex-auto flex-wrap items-center gap-2 menu:flex-none">
              <Button
                label={t('common.select_all')}
                type="button"
                variant="secondary"
                className={ACTION_BUTTON}
                onClick={handleSelectAll}
                disabled={!selectedUser || loadingPermission || saving}
              />
              <Button
                label={t('common.clear')}
                type="button"
                variant="secondary"
                className={ACTION_BUTTON}
                onClick={handleClearAll}
                disabled={!selectedUser || loadingPermission || saving}
              />
              <Button
                label={saving ? t('common.saving') : t('common.save')}
                type="button"
                variant="search"
                className={ACTION_BUTTON}
                onClick={handleSave}
                disabled={!selectedUser || loadingPermission || saving}
              />
            </div>
          </div>

          <div className="scrollbar-thin-emerald px-4 pb-5 menu:min-h-0 menu:flex-1 menu:overflow-auto menu:px-6">
            {loadingPermission ? (
              <div className="py-14 text-center text-sm text-white/62">
                {t('system_decentral.loading_permissions')}
              </div>
            ) : (
              MENU_SIDEBAR.map((group) => {
                const groupPaths = group.sidebarItem.map((item) => item.path);
                const checkedCount = groupPaths.filter((path) =>
                  selectedSet.has(path),
                ).length;

                return (
                  <section key={group.name}>
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.name)}
                      disabled={!selectedUser}
                      className="flex w-full items-center justify-between gap-3 pt-[18px] pb-2 text-left text-[13px] font-semibold text-white/70 transition-colors not-disabled:cursor-pointer not-disabled:hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300/70"
                    >
                      <span>{t(group.name)}</span>
                      <span>
                        {checkedCount}/{groupPaths.length}
                      </span>
                    </button>

                    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(250px,100%),1fr))] gap-2.5">
                      {group.sidebarItem.map((item) => (
                        <Checkbox
                          key={item.path}
                          card
                          id={item.path}
                          title={t(item.text)}
                          checked={selectedSet.has(item.path)}
                          onChange={() => togglePath(item.path)}
                          disabled={!selectedUser}
                        />
                      ))}
                    </div>
                  </section>
                );
              })
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default SystemDecentralization;
