// Top brand row for the sidebar: keeps the collapse/expand button in the same
// top-right slot when collapsed (104px on macOS so it sits cleanly beside the traffic lights).
import { div, image, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { theme, run, window, shared, setShared, layout } from "herdr";
import { findNode } from "./find-node.js";

const narrow = () => (findNode(layout(), "sidebar")?.size?.px ?? Infinity) < 160;
const RAIL_MAC = 76;
const RAIL_OTHER = 56;

export function toggleSidebar() {
  const width = findNode(layout(), "sidebar")?.size?.px;
  if (!narrow()) setShared("sidebar.width", width);
  setShared("sidebar.collapsed", !narrow());
  run("layout.resize", {
    id: "sidebar",
    px: narrow() ? (shared("sidebar.width") ?? 268) : window()?.platform === "macos" ? RAIL_MAC : RAIL_OTHER,
  });
}

export class Brand {
  init() {}

  button(id, iconEl, tip, action) {
    const t = theme();
    return div()
      .id(id)
      .size(26)
      .flex_none()
      .flex()
      .items_center()
      .justify_center()
      .rounded(6)
      .cursor_pointer()
      .text_color(t.muted)
      .hover((s) => s.bg(t.hover).text_color(t.foreground))
      .tooltip(tip)
      .on_mouse_down("left", (_e, cx) => cx.stop_propagation())
      .on_click(action)
      .child(iconEl);
  }

  render() {
    const t = theme();
    const collapsed = narrow();
    const isMac = window()?.platform === "macos" && !window()?.fullscreen;
    return h_flex()
      .size_full()
      .bg(t.chrome)
      .pl(collapsed ? 6 : isMac ? 76 : 14)
      .pr(collapsed ? 6 : 10)
      .gap(4)
      .items_center()
      .justify_end()
      .text_size(13.5)
      .when(!collapsed, (el) =>
        el
          .child(
            h_flex()
              .flex_1()
              .gap(8)
              .items_center()
              .child(image("frame/welcome/herdr.png").size(20).rounded(5))
              .child(div().font_semibold().text_color(t.foreground).child("Herdr")),
          )
          .child(
            this.button(
              "search",
              svg("mods/workspace-chrome/search.svg").size(15),
              "Search",
              () => run("mod.open", { name: "picker" }),
            ),
          )
          .child(
            this.button(
              "sidebar-toggle",
              svg("mods/workspace-chrome/sidebar.svg").size(15),
              "收合側欄",
              toggleSidebar,
            ),
          ),
      );
  }
}
