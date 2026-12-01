// LocalLeaf: a copy of Overleaf's features/file-tree/components/file-tree-folder.tsx
// whose folders all collapse on COLLAPSE_FOLDERS_EVENT, sent by the
// "Collapse folders" button (file-tree-action-buttons.tsx). Changes are
// marked "LocalLeaf".
import { useCallback, useEffect } from 'react'
import classNames from 'classnames'

import {
  useFileTreeSelectable,
  useSelectableEntity,
} from '@/features/file-tree/contexts/file-tree-selectable'
import { useDroppable } from '@/features/file-tree/contexts/file-tree-draggable'

import FileTreeItemInner from '@/features/file-tree/components/file-tree-item/file-tree-item-inner'
import FileTreeFolderList from '@/features/file-tree/components/file-tree-folder-list'
import usePersistedState from '@/shared/hooks/use-persisted-state'
import { Folder } from '../../../../../../types/folder'
import { Doc } from '../../../../../../types/doc'
import { FileRef } from '../../../../../../types/file-ref'
import useEventListener from '@/shared/hooks/use-event-listener'
import FileTreeFolderIcons from '@/features/file-tree/components/file-tree-folder-icons'

// LocalLeaf
export const COLLAPSE_FOLDERS_EVENT = 'localleaf:collapse-folders'

function FileTreeFolder({
  name,
  id,
  folders,
  docs,
  files,
}: {
  name: string
  id: string
  folders: Folder[]
  docs: Doc[]
  files: FileRef[]
}) {
  const { isSelected, props: selectableEntityProps } = useSelectableEntity(
    id,
    'folder'
  )

  const { selectedEntityParentIds } = useFileTreeSelectable()

  const [expanded, setExpanded] = usePersistedState(
    `folder.${id}.expanded`,
    false
  )

  useEffect(() => {
    if (selectedEntityParentIds.has(id)) {
      setExpanded(true)
    }
  }, [id, selectedEntityParentIds, setExpanded])

  // LocalLeaf
  useEventListener(
    COLLAPSE_FOLDERS_EVENT,
    useCallback(() => setExpanded(false), [setExpanded])
  )

  const handleExpandCollapseClick = useCallback(() => {
    setExpanded(expanded => !expanded)
  }, [setExpanded])

  const onClick = useCallback(() => {
    handleExpandCollapseClick()
  }, [handleExpandCollapseClick])

  const { isOver: isOverRoot, dropRef: dropRefRoot } = useDroppable(id)
  const { isOver: isOverList, dropRef: dropRefList } = useDroppable(id)

  return (
    <>
      <li
        // eslint-disable-next-line jsx-a11y/role-has-required-aria-props
        role="treeitem"
        // aria-selected is provided in selectableEntityProps
        {...selectableEntityProps}
        aria-expanded={expanded}
        aria-label={name}
        ref={dropRefRoot}
        className={classNames(selectableEntityProps.className, {
          'dnd-droppable-hover': isOverRoot || isOverList,
        })}
        translate="no"
      >
        <FileTreeItemInner
          id={id}
          name={name}
          type="folder"
          isSelected={isSelected}
          onClick={onClick}
          icons={<FileTreeFolderIcons expanded={expanded} />}
        />
      </li>
      {expanded ? (
        <FileTreeFolderList
          folders={folders}
          docs={docs}
          files={files}
          dropRef={dropRefList}
        />
      ) : null}
    </>
  )
}

export default FileTreeFolder
