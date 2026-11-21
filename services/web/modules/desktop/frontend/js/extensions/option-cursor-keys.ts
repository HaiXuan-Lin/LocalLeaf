import { Prec } from "@codemirror/state";
import { Command, EditorView } from "@codemirror/view";
import {
  cursorCharLeft,
  cursorCharRight,
  cursorLineBoundaryBackward,
  cursorLineBoundaryForward,
  cursorLineDown,
  cursorLineUp,
} from "@codemirror/commands";

/**
 * Cursor movement on the letter keys, as in a VS Code set up that way:
 *
 *   ⌥A ⌥S ⌥D ⌥W   left, down, right, up (what the arrow keys do)
 *   ⌥Q ⌥L         start / end of the line (what Home and End do)
 *
 * Keys are matched by position (KeyboardEvent.code), not by the character
 * they type: on macOS ⌥A types "å", which is how CodeMirror's keymaps see it,
 * and that character depends on the keyboard layout. The characters these
 * keys normally type (å ß ∂ ∑ œ ¬) are no longer typed in the editor.
 *
 * Off in the Emacs keybinding mode, where ⌥D, ⌥W, ⌥Q and ⌥L have their own
 * meaning.
 */
const COMMANDS: Record<string, Command> = {
  KeyA: cursorCharLeft,
  KeyS: cursorLineDown,
  KeyD: cursorCharRight,
  KeyW: cursorLineUp,
  KeyQ: cursorLineBoundaryBackward,
  KeyL: cursorLineBoundaryForward,
};

export const extension = () =>
  // before the keymaps, so that autocomplete or Vim do not see the key first
  Prec.highest(
    EditorView.domEventHandlers({
      keydown(event, view) {
        if (
          !event.altKey ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.isComposing
        ) {
          return false;
        }
        const command = COMMANDS[event.code];
        if (!command) return false;
        // set by @replit/codemirror-emacs
        if (view.scrollDOM.classList.contains("cm-emacsMode")) return false;
        event.preventDefault();
        command(view);
        return true;
      },
    }),
  );
