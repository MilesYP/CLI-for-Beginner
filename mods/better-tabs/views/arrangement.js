// Which toolbar actions show, and in what order, saved per layout and toolbar.
import { shared, setShared, openOverlay } from "herdr";
import { toolbarPreferences, toolbarPartition, placeToolbarAction, hideToolbarAction } from "../actions/toolbar.js";

const PREFERENCES_KEY = "better-tabs.toolbar";
// Each row is 32px, with 2px gaps and 5px padding on each edge.
const menuHeight = (count) => Math.min(420, Math.max(1, count) * 34 + 8);

export const arrangementMethods = {
  toolbarScope() {
    return this.config().toolbarScope ?? JSON.stringify([shared("layout") ?? "default", "main"]);
  },

  // Until the person changes the toolbar, an action marked `hidden` in the layout starts hidden.
  preferences() {
    const saved = shared(PREFERENCES_KEY)?.[this.toolbarScope()];
    if (saved) return toolbarPreferences(saved);
    const all = this.config().mode === "overflow" ? (this.config().allButtons ?? this.entries()) : this.entries();
    return toolbarPreferences({ hidden: all.filter((entry) => entry.hidden).map((entry) => entry.id) });
  },

  // Shows a hidden action where it was, or hides a shown one.
  toggleAction(entry) {
    const saved = this.preferences();
    this.savePreferences(
      saved.hidden.includes(entry.id)
        ? { ...saved, hidden: saved.hidden.filter((id) => id !== entry.id) }
        : hideToolbarAction(saved, entry.id),
    );
  },

  savePreferences(value) {
    setShared(PREFERENCES_KEY, {
      ...(shared(PREFERENCES_KEY) ?? {}),
      [this.toolbarScope()]: value,
    });
  },

  toolbar() {
    const limit = Math.max(0, Math.floor(((this.width ?? 1200) - 350) / 100));
    return toolbarPartition(this.entries(), this.preferences(), limit);
  },

  pinAction(entry, target = null, after = false) {
    const entries =
      this.config().mode === "overflow"
        ? (this.config().allButtons ?? this.entries())
        : this.entries();
    this.savePreferences(placeToolbarAction(entries, this.preferences(), entry.id, target, after));
  },

  // The ⋮ lists every action, each with a box to show or hide it in the toolbar.
  openActions() {
    const entries = this.entries();
    const bounds = this.moreBounds;
    // A popup is another copy of this mod. Pass its originating scope and full
    // action list so pinning can update the toolbar after the popup closes.
    openOverlay({
      ...(bounds
        ? {
            at: {
              x: Math.max(0, bounds.x + bounds.width - this.settings.menu.width),
              y: bounds.y + bounds.height + 6,
            },
          }
        : {}),
      mod: "better-tabs",
      kind: "popup",
      width: this.settings.menu.width,
      height: menuHeight(entries.length),
      props: {
        ...this.config(),
        mode: "overflow",
        toolbarScope: this.toolbarScope(),
        allButtons: this.entries(),
        buttons: entries,
        rememberPanels: false,
      },
    });
  },
};

export { menuHeight };
