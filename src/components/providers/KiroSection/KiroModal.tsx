import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useNotificationStore } from '@/stores';
import type { KiroConfig } from '@/types';
import type { KiroFormState, ProviderModalProps } from '../types';

interface KiroModalProps extends ProviderModalProps<KiroConfig, KiroConfig> {
  isSaving: boolean;
}

const buildEmptyForm = (): KiroFormState => ({
  mode: 'file',
  tokenFile: '',
  agentTaskType: '',
  accessToken: '',
  refreshToken: '',
  profileArn: '',
  proxyUrl: '',
});

export function KiroModal({
  isOpen,
  editIndex,
  initialData,
  onClose,
  onSave,
  isSaving,
}: KiroModalProps) {
  const { t } = useTranslation();
  const { showNotification } = useNotificationStore();
  const [form, setForm] = useState<KiroFormState>(buildEmptyForm);

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      const mode = initialData.tokenFile ? 'file' : 'token';
      setForm({
        mode,
        tokenFile: initialData.tokenFile || '',
        agentTaskType: initialData.agentTaskType || '',
        accessToken: initialData.accessToken || '',
        refreshToken: initialData.refreshToken || '',
        profileArn: initialData.profileArn || '',
        proxyUrl: initialData.proxyUrl || '',
      });
    } else {
      setForm(buildEmptyForm());
    }
  }, [initialData, isOpen]);

  const handleSave = () => {
    if (form.mode === 'file') {
      if (!form.tokenFile?.trim()) {
        showNotification(t('ai_providers.kiro_token_file_required'), 'error');
        return;
      }
    } else {
      if (!form.accessToken?.trim()) {
        showNotification(t('ai_providers.kiro_access_token_required'), 'error');
        return;
      }
      if (!form.refreshToken?.trim()) {
        showNotification(t('ai_providers.kiro_refresh_token_required'), 'error');
        return;
      }
      if (!form.profileArn?.trim()) {
        showNotification(t('ai_providers.kiro_profile_arn_required'), 'error');
        return;
      }
    }

    const payload: KiroConfig = {
      proxyUrl: form.proxyUrl?.trim() || undefined,
    };

    if (form.mode === 'file') {
      payload.tokenFile = form.tokenFile?.trim();
      if (form.agentTaskType?.trim()) {
        payload.agentTaskType = form.agentTaskType.trim();
      }
    } else {
      payload.accessToken = form.accessToken?.trim();
      payload.refreshToken = form.refreshToken?.trim();
      payload.profileArn = form.profileArn?.trim();
    }

    void onSave(payload, editIndex);
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title={
        editIndex !== null
          ? t('ai_providers.kiro_edit_modal_title')
          : t('ai_providers.kiro_add_modal_title')
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSaving}>
            {t('common.cancel')}
          </Button>
          <Button onClick={handleSave} loading={isSaving}>
            {t('common.save')}
          </Button>
        </>
      }
    >
      <div className="form-group">
        <label>{t('ai_providers.kiro_mode_label')}</label>
        <div style={{ display: 'flex', gap: 10, marginTop: 5 }}>
          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <input
              type="radio"
              checked={form.mode === 'file'}
              onChange={() => setForm((prev) => ({ ...prev, mode: 'file' }))}
              disabled={isSaving}
            />
            <span style={{ marginLeft: 6 }}>{t('ai_providers.kiro_mode_file')}</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <input
              type="radio"
              checked={form.mode === 'token'}
              onChange={() => setForm((prev) => ({ ...prev, mode: 'token' }))}
              disabled={isSaving}
            />
            <span style={{ marginLeft: 6 }}>{t('ai_providers.kiro_mode_token')}</span>
          </label>
        </div>
      </div>

      {form.mode === 'file' ? (
        <>
          <Input
            label={t('ai_providers.kiro_token_file_label')}
            placeholder="~/.aws/sso/cache/kiro-auth-token.json"
            value={form.tokenFile}
            onChange={(e) => setForm((prev) => ({ ...prev, tokenFile: e.target.value }))}
            disabled={isSaving}
          />
          <Input
            label={t('ai_providers.kiro_agent_task_type_label')}
            placeholder={t('ai_providers.kiro_agent_task_type_placeholder')}
            value={form.agentTaskType}
            onChange={(e) => setForm((prev) => ({ ...prev, agentTaskType: e.target.value }))}
            disabled={isSaving}
            hint={t('ai_providers.kiro_agent_task_type_hint')}
          />
        </>
      ) : (
        <>
          <Input
            label={t('ai_providers.kiro_access_token_label')}
            value={form.accessToken}
            onChange={(e) => setForm((prev) => ({ ...prev, accessToken: e.target.value }))}
            disabled={isSaving}
            type="password"
          />
          <Input
            label={t('ai_providers.kiro_refresh_token_label')}
            value={form.refreshToken}
            onChange={(e) => setForm((prev) => ({ ...prev, refreshToken: e.target.value }))}
            disabled={isSaving}
            type="password"
          />
          <Input
            label={t('ai_providers.kiro_profile_arn_label')}
            value={form.profileArn}
            onChange={(e) => setForm((prev) => ({ ...prev, profileArn: e.target.value }))}
            disabled={isSaving}
          />
        </>
      )}

      <Input
        label={t('common.proxy_url')}
        value={form.proxyUrl}
        onChange={(e) => setForm((prev) => ({ ...prev, proxyUrl: e.target.value }))}
        disabled={isSaving}
      />
    </Modal>
  );
}
