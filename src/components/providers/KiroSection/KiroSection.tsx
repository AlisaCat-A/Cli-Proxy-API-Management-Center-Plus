import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { KiroConfig } from '@/types';
import styles from '@/pages/AiProvidersPage.module.scss';
import { ProviderList } from '../ProviderList';
import { KiroModal } from './KiroModal';

interface KiroSectionProps {
  configs: KiroConfig[];
  loading: boolean;
  disableControls: boolean;
  isSaving: boolean;
  isModalOpen: boolean;
  modalIndex: number | null;
  onAdd: () => void;
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
  onCloseModal: () => void;
  onSave: (data: KiroConfig, index: number | null) => Promise<void>;
}

export function KiroSection({
  configs,
  loading,
  disableControls,
  isSaving,
  isModalOpen,
  modalIndex,
  onAdd,
  onEdit,
  onDelete,
  onCloseModal,
  onSave,
}: KiroSectionProps) {
  const { t } = useTranslation();
  const actionsDisabled = disableControls || isSaving;

  const initialData = modalIndex !== null ? configs[modalIndex] : undefined;

  return (
    <>
      <Card
        title={
          <span className={styles.cardTitle}>
            {t('ai_providers.kiro_title')}
          </span>
        }
        extra={
          <Button size="sm" onClick={onAdd} disabled={actionsDisabled}>
            {t('ai_providers.kiro_add_button')}
          </Button>
        }
      >
        <ProviderList<KiroConfig>
          items={configs}
          loading={loading}
          keyField={(item) => item.tokenFile || item.accessToken || item.proxyUrl || 'unknown'}
          emptyTitle={t('ai_providers.kiro_empty_title')}
          emptyDescription={t('ai_providers.kiro_empty_desc')}
          onEdit={onEdit}
          onDelete={onDelete}
          actionsDisabled={actionsDisabled}
          renderContent={(item) => (
            <Fragment>
              <div className="item-title">
                {item.tokenFile
                  ? `${t('ai_providers.kiro_mode_file')}: ${item.tokenFile}`
                  : t('ai_providers.kiro_mode_token')}
              </div>

              {item.agentTaskType && (
                <div className={styles.fieldRow}>
                  <span className={styles.fieldLabel}>{t('ai_providers.kiro_agent_task_type_label')}:</span>
                  <span className={styles.fieldValue}>{item.agentTaskType}</span>
                </div>
              )}

              {item.profileArn && (
                <div className={styles.fieldRow}>
                  <span className={styles.fieldLabel}>{t('ai_providers.kiro_profile_arn_label')}:</span>
                  <span className={styles.fieldValue}>{item.profileArn}</span>
                </div>
              )}

              {item.proxyUrl && (
                <div className={styles.fieldRow}>
                  <span className={styles.fieldLabel}>{t('common.proxy_url')}:</span>
                  <span className={styles.fieldValue}>{item.proxyUrl}</span>
                </div>
              )}
            </Fragment>
          )}
        />
      </Card>

      <KiroModal
        isOpen={isModalOpen}
        editIndex={modalIndex}
        initialData={initialData}
        onClose={onCloseModal}
        onSave={onSave}
        isSaving={isSaving}
      />
    </>
  );
}
