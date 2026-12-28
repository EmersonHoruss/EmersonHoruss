import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "./sections";

/** A section is the current one once its top goes above this part of the screen. */
const READING_LINE = 0.4;

const findActive = (): SectionId | undefined =>
  [...SECTIONS].reverse().find((id, i) => {
    const box = document.getElementById(id)?.getBoundingClientRect(); // a section may still be loading
    if (!box) return false;
    // On tall screens the page ends before the last section gets that high: seeing it whole is enough.
    const isLastInSight = i === 0 && box.bottom <= window.innerHeight;
    return isLastInSight || box.top <= window.innerHeight * READING_LINE;
  });

/** The section on screen, or undefined while the page loads. */
export function useActiveSection(): SectionId | undefined {
  const [active, setActive] = useState<SectionId>();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(findActive()));
    };
    update();
    // Scroll events do not bubble: capturing them works for the page and for a box inside it.
    document.addEventListener("scroll", update, { capture: true, passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", update, { capture: true });
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}
