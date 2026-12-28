import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "./sections";

/** A section is the current one once its top goes above this part of the screen. */
const READING_LINE = 0.4;

const findActive = (): SectionId | undefined =>
  [...SECTIONS].reverse().find((id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top; // a section may still be loading
    return top !== undefined && top <= window.innerHeight * READING_LINE;
  });

/** The section on screen, or undefined at the top of the page. */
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
