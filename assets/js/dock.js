import { EVENTS, emit } from "./core.js";
import { REDUCED_MOTION_QUERY } from "./layout.js";

export function initDock() {
  const dock = document.getElementById("dock");
  if (!dock) return;

  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
  const progress = document.getElementById("reading-progress");
  const topButton = document.getElementById("dock-top");

  const updateScrollState = () => {
    // Fade in the backdrop as content starts passing under the navigation.
    const opacity = Math.min(1, Math.max(0, window.scrollY / 16));
    dock.style.setProperty("--dock-opacity", String(opacity));
    if (!progress) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const value = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
    progress.style.setProperty("--reading-progress", `${value}%`);
  };

  const syncBackToTop = () => {
    if (!topButton) return;
    topButton.hidden = window.scrollY <= window.innerHeight * 0.8;
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateScrollState();
      syncBackToTop();
      ticking = false;
    });
  };

  syncBackToTop();
  updateScrollState();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  document.getElementById("dock-search")?.addEventListener("click", () => {
    emit(EVENTS.searchOpen);
  });

  document.getElementById("dock-toc")?.addEventListener("click", () => {
    emit(EVENTS.tocToggle);
  });

  document.getElementById("dock-comments")?.addEventListener("click", () => {
    document.getElementById("comments")?.scrollIntoView({
      behavior: reducedMotion.matches ? "auto" : "smooth",
      block: "start",
    });
  });

  topButton?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  });

  dock.addEventListener("keydown", (event) => {
    const items = [...dock.querySelectorAll(".dock-item")].filter(
      (item) => !item.hidden && item.getClientRects().length > 0
    );
    if (items.length === 0) return;

    const current = items.indexOf(document.activeElement);
    if (current < 0) return;
    const rtl = document.documentElement.dir === "rtl";
    const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
    const prevKey = rtl ? "ArrowRight" : "ArrowLeft";
    let target = null;
    if (event.key === nextKey) target = current < 0 ? 0 : (current + 1) % items.length;
    if (event.key === prevKey) target = current <= 0 ? items.length - 1 : current - 1;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = items.length - 1;

    if (target !== null) {
      event.preventDefault();
      items[target].focus();
    }
  });
}
