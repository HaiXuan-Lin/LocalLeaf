import { ComponentProps } from "react";
// Resolves to Overleaf's own module: a replacement may import what it replaces.
import { Tab as OverleafTab } from "@/features/source-editor/components/tabs/tab";

/**
 * Overleaf's editor tab, whose close button also works on the last tab
 * (see context/tabs-context.tsx).
 */
export function Tab(props: ComponentProps<typeof OverleafTab>) {
  return <OverleafTab {...props} canCloseTab />;
}
