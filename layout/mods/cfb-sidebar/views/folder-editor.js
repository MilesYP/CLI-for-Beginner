import { div } from "gpui-kit";
import { h_flex, v_flex, Input, InputState } from "gpui-base";
import { closeOverlay, props, setShared, shared, spaces, theme } from "herdr";
import { emptyFolder, FOLDER_STATE, folderOrder, moveFolder, readFolders, updateFolder } from "./space-folders.js";

export class FolderEditor {
  init() {
    const { folder, parent, spaceCount = 0 } = props();
    this.folder = folder;
    this.parent = parent;
    this.spaceCount = spaceCount;
    this.input = InputState.new({
      placeholder: "Folder name",
      value: readFolders(shared(FOLDER_STATE)).folders.find((entry) => entry.id === folder)?.name ?? "",
    });
    this.input.on("submit", (_event, cx) => this.save(cx));
    this.input.focus();
  }

  save(cx) {
    const state = readFolders(shared(FOLDER_STATE));
    const id = this.folder ?? `folder-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    if (this.folder && !state.folders.some((entry) => entry.id === id)) return this.close();
    const next = updateFolder(state, { id, parent: this.parent, name: this.input.value() });
    if (!next) {
      this.error = "Enter a folder name. Subfolders go one level below a top-level folder.";
      cx.notify();
      return;
    }
    setShared(FOLDER_STATE, next);
    this.close();
  }

  remove() {
    const state = readFolders(shared(FOLDER_STATE));
    if (!emptyFolder(state, this.folder, spaces().map((space) => space.id))) return;
    setShared(FOLDER_STATE, {
      folders: state.folders.filter((folder) => folder.id !== this.folder),
      members: Object.fromEntries(Object.entries(state.members).filter(([, folder]) => folder !== this.folder)),
    });
    this.close();
  }

  close() {
    closeOverlay(props().overlay);
  }

  addChild(cx) {
    this.parent = this.folder;
    this.folder = null;
    this.error = null;
    this.input.set_value("");
    this.input.focus();
    cx.notify();
  }

  move(direction, cx) {
    const state = readFolders(shared(FOLDER_STATE));
    const next = moveFolder(state, this.folder, this.spaceCount, direction);
    if (next === state) return;
    setShared(FOLDER_STATE, next);
    cx.notify();
  }

  button(id, label, action, primary = false) {
    const t = theme();
    return h_flex()
      .id(id).h(28).px(9).rounded(6).items_center().cursor_pointer()
      .bg(primary ? t.solid : t.raised)
      .text_color(primary ? t.solid_foreground : t.foreground)
      .hover((style) => style.opacity(0.85))
      .on_click((_event, cx) => action(cx))
      .child(label);
  }

  render() {
    const t = theme();
    const state = readFolders(shared(FOLDER_STATE));
    const folder = state.folders.find((entry) => entry.id === this.folder);
    const canDelete = folder && emptyFolder(state, folder.id, spaces().map((space) => space.id));
    const order = folder ? folderOrder(state.folders.filter((entry) => entry.parent === folder.parent), this.spaceCount) : [];
    const position = order.indexOf(this.folder);
    return v_flex()
      .id("space-folder-editor").size_full().p(14).gap(10).bg(t.popover).text_color(t.foreground).text_size(13)
      .child(div().font_semibold().child(folder ? "Rename folder" : this.parent ? "New subfolder" : "New folder"))
      .child(Input.new(this.input).h(32).px(9).rounded(6).bg(t.raised).text_size(13))
      .when(Boolean(this.error), (el) => el.child(div().text_color(t.ansi1).child(this.error)))
      .when(Boolean(folder), (el) => el.child(h_flex().gap(7)
        .when(position > 0, (row) => row.child(this.button("folder-up", "Move up", (cx) => this.move(-1, cx))))
        .when(position < order.length - 1, (row) => row.child(this.button("folder-down", "Move down", (cx) => this.move(1, cx))))
        .when(folder.parent === null, (row) => row.child(this.button("folder-add-child", "New subfolder", (cx) => this.addChild(cx))))))
      .child(h_flex().gap(7).items_center().justify_end()
        .when(Boolean(canDelete), (el) => el.child(this.button("folder-delete", "Delete empty folder", () => this.remove())))
        .child(this.button("folder-cancel", "Cancel", () => this.close()))
        .child(this.button("folder-save", folder ? "Rename" : "Create", (cx) => this.save(cx), true)));
  }
}
