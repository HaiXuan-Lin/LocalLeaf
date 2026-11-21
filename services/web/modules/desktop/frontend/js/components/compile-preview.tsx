import { useEffect, useRef } from "react";
import { useLocalCompileContext } from "@/shared/context/local-compile-context";

/**
 * The second half of a compile of another main file (e.g. chapter2.tex after
 * chapter1.tex). The app answers such a compile at once with the PDF that an
 * earlier compile left in that file's build/ folder, marked `desktopPreview`
 * (Compiler._cachedPreview in desktop/main). As soon as the editor shows it,
 * this starts the real compile, whose PDF then replaces it.
 *
 * Mounted inside the editor's contexts through the module slot
 * "mainEditorLayoutModals"; renders nothing.
 */
export default function CompilePreview() {
  const { pdfFile, compiling, startCompile } = useLocalCompileContext();
  const startCompileRef = useRef(startCompile);
  const followedUp = useRef<string | null>(null);

  useEffect(() => {
    startCompileRef.current = startCompile;
  });

  useEffect(() => {
    if (!pdfFile?.desktopPreview || compiling) return;
    const build: string = pdfFile.build;
    if (followedUp.current === build) return;
    followedUp.current = build;
    // Not before this render's effects have run: the compile context marks
    // itself idle in an effect of its own, which runs after this one, and
    // until then takes a new compile for a second click on a running one.
    window.setTimeout(() => startCompileRef.current({}), 0);
  }, [pdfFile, compiling]);

  return null;
}
