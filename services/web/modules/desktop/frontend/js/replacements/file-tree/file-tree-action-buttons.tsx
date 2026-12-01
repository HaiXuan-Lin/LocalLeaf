// LocalLeaf: a copy of Overleaf's
// features/file-tree/components/file-tree-action-buttons.tsx. As in VS Code's
// Explorer, the last button collapses all folders instead of closing the
// pane (the rail icon still does that). It also clears the selection when the
// last editor tab is closed (context/tabs-context.tsx), since it is always
// mounted inside the file tree's contexts. Changes are marked "LocalLeaf".
import { useTranslation } from 'react-i18next'
import * as eventTracking from '@/infrastructure/event-tracking'
import { useFileTreeActionable } from '@/features/file-tree/contexts/file-tree-actionable'
import { useFileTreeData } from '@/shared/context/file-tree-data-context'
import React from 'react'
import { useCommandProvider } from '@/features/ide-react/hooks/use-command-provider'
import { usePermissionsContext } from '@/features/ide-react/context/permissions-context'
import FileTreeActionButton from '@/features/file-tree/components/file-tree-action-button'
import { useFileTreeSelectable } from '@/features/file-tree/contexts/file-tree-selectable'
import useEventListener from '@/shared/hooks/use-event-listener'
import { CLEAR_FILE_SELECTION_EVENT } from '@/features/ide-react/context/tabs-context'
import { COLLAPSE_FOLDERS_EVENT } from './file-tree-folder'
import CollapseFoldersIcon from './collapse-folders-icon'
import OLTooltip from '@/shared/components/ol/ol-tooltip'
import useIsNetworkStalled from '@/features/ide-react/hooks/use-is-network-stalled'

export default function FileTreeActionButtons({
  fileTreeExpanded,
}: {
  fileTreeExpanded: boolean
}) {
  const { t } = useTranslation()
  const { fileTreeReadOnly } = useFileTreeData()
  const { write } = usePermissionsContext()
  const { selectedEntityIds, unselect } = useFileTreeSelectable()
  const isDisabledDueToNetworkStall = useIsNetworkStalled()

  const {
    canCreate,
    canBulkDelete,
    startDeleting,
    startCreatingFolder,
    startCreatingDocOrFile,
    startUploadingDocOrFile,
  } = useFileTreeActionable()

  // LocalLeaf: see context/tabs-context.tsx.
  useEventListener(CLEAR_FILE_SELECTION_EVENT, () => {
    selectedEntityIds.forEach(id => unselect(id))
  })

  const collapseFolders = () => {
    window.dispatchEvent(new CustomEvent(COLLAPSE_FOLDERS_EVENT))
  }

  useCommandProvider(() => {
    if (!canCreate || fileTreeReadOnly || !write) return
    return [
      {
        label: t('new_file'),
        id: 'new_file',
        handler: ({ location }) => {
          eventTracking.sendMB('new-file-click', { location })
          startCreatingDocOrFile()
        },
        disabled: isDisabledDueToNetworkStall,
      },
      {
        label: t('new_folder'),
        id: 'new_folder',
        handler: startCreatingFolder,
        disabled: isDisabledDueToNetworkStall,
      },
      {
        label: t('upload_file'),
        id: 'upload_file',
        handler: ({ location }) => {
          eventTracking.sendMB('upload-click', { location })
          startUploadingDocOrFile()
        },
        disabled: isDisabledDueToNetworkStall,
      },
    ]
  }, [
    canCreate,
    fileTreeReadOnly,
    startCreatingDocOrFile,
    t,
    startCreatingFolder,
    startUploadingDocOrFile,
    write,
    isDisabledDueToNetworkStall,
  ])

  if (fileTreeReadOnly) return null

  const createWithAnalytics = () => {
    eventTracking.sendMB('new-file-click', { location: 'toolbar' })
    startCreatingDocOrFile()
  }

  const uploadWithAnalytics = () => {
    eventTracking.sendMB('upload-click', { location: 'toolbar' })
    startUploadingDocOrFile()
  }

  return (
    <div className="file-tree-toolbar-action-buttons">
      {fileTreeExpanded && (
        <>
          {canCreate && (
            <FileTreeActionButton
              id="new-file"
              description={t('new_file')}
              onClick={createWithAnalytics}
              iconType="note_add"
              disabled={isDisabledDueToNetworkStall}
            />
          )}
          {canCreate && (
            <FileTreeActionButton
              id="new-folder"
              description={t('new_folder')}
              onClick={startCreatingFolder}
              iconType="create_new_folder"
              disabled={isDisabledDueToNetworkStall}
            />
          )}
          {canCreate && (
            <FileTreeActionButton
              id="upload"
              description={t('upload')}
              onClick={uploadWithAnalytics}
              iconType="upload"
              disabled={isDisabledDueToNetworkStall}
            />
          )}
          {canBulkDelete && (
            <FileTreeActionButton
              id="delete"
              description={t('delete')}
              onClick={startDeleting}
              iconType="delete"
            />
          )}
        </>
      )}
      {/* LocalLeaf: Collapse Folders in Explorer, in place of Close. */}
      {fileTreeExpanded && (
        // Laid out as FileTreeActionButton, with a drawn icon.
        <OLTooltip
          id="collapse-folders"
          description="Collapse folders"
          overlayProps={{ placement: 'bottom' }}
        >
          <button
            className="btn file-tree-toolbar-action-button"
            onClick={collapseFolders}
          >
            <CollapseFoldersIcon />
            <span className="visually-hidden">Collapse folders</span>
          </button>
        </OLTooltip>
      )}
    </div>
  )
}
