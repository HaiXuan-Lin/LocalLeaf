import { useEffect, useRef } from "react";
import { useTabsContext } from "@/features/ide-react/context/tabs-context";
import { useFileTreeOpenContext } from "@/features/ide-react/context/file-tree-open-context";
import { getBridge } from "../bridge";

/**
 * Carries out commands that the app's menus send to the editor
 * (DesktopApp.sendCommand in desktop/main). Mounted inside the editor's
 * contexts through the module slot "mainEditorLayoutModals"; renders nothing.
 *
 *   close-tab   File ▸ Close Tab (⌘W): close the current editor tab. As in
 *               Overleaf, the last tab stays open; the window closes with ⇧⌘W.
 */
export default function DesktopCommands() {
  const { tabs, closeTab } = useTabsContext();
  const { openEntity } = useFileTreeOpenContext();
  const latest = useRef({ tabs, closeTab, openEntity });

  useEffect(() => {
    latest.current = { tabs, closeTab, openEntity };
  });

  useEffect(() => {
    const bridge = getBridge();
    if (!bridge) return;
    return bridge.onCommand((command) => {
      if (command !== "close-tab") return;
      const { tabs, closeTab, openEntity } = latest.current;
      const id = openEntity?.entity._id;
      // `tabs` is empty when tabs are switched off in the settings.
      if (id && tabs.length > 1 && tabs.some((tab) => tab.id === id)) {
        void closeTab(id);
      }
    });
  }, []);

  return null;
}
