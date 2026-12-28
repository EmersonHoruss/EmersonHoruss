import { useEffect, type RefObject } from "react";

/** Slow parts of the page (e.g. the stats) can still push the section down for a while. */
const SETTLE_MS = 10_000;
const USER_INPUT = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

/**
 * Opens the page at the section in the URL ("…/#experience"). The browser looks for it before the content is
 * loaded and gives up, so this does it once `ready`, and holds the position while the sections above finish
 * loading. It lets go as soon as the visitor does anything. `content`: the element that grows as they load.
 */
export function useScrollToHash(ready: boolean, content: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!ready || !id || !content.current) return;

    // Looked up every time: a section loaded in its own chunk may not exist yet.
    const observer = new ResizeObserver(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
    observer.observe(content.current); // also fires right away

    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      USER_INPUT.forEach((type) => window.removeEventListener(type, stop));
    };
    const timer = window.setTimeout(stop, SETTLE_MS);
    USER_INPUT.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    return stop;
  }, [ready, content]);
}
