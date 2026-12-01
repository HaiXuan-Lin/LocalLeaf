/**
 * "Collapse folders" (unfold_less) for the file tree's header. Overleaf's
 * outlined icon font is a subset that lacks this glyph, so it is drawn here
 * to match it: Material Symbols Rounded at weight 400 on the 24-unit grid
 * (a 2-unit stroke with round ends), shown at the font's 20px size and in
 * its colour. Two chevrons point at each other, as folders fold up.
 */
export default function CollapseFoldersIcon() {
  return (
    <span className="material-symbols unfilled" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ display: "block" }}
      >
        <path d="M7.5 4.5 12 9l4.5-4.5" />
        <path d="M7.5 19.5 12 15l4.5 4.5" />
      </svg>
    </span>
  );
}
