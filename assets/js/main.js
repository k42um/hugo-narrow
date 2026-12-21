import { initAnnouncement } from "./announcement.js";
import { initAppearance } from "./appearance.js";
import { initCodeBlocks } from "./codeblock.js";
import { initContextBar } from "./context-bar.js";
import { initDock } from "./dock.js";
import { initPopovers } from "./popovers.js";
import { initTabs } from "./tabs.js";

function boot() {
  initAppearance();

  initPopovers();
  initContextBar();
  initDock();
  initAnnouncement();
  initTabs();
  initCodeBlocks();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
