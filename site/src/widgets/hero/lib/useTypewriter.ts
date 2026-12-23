import { useReducedMotion } from "@mantine/hooks";
import { useEffect, useState } from "react";

interface TypewriterTiming {
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
  pauseMs?: number;
}

/** Types each phrase, holds it, deletes it, and moves to the next — forever. Static with reduced motion. */
export function useTypewriter(phrases: string[], { typeMs = 75, deleteMs = 35, holdMs = 1800, pauseMs = 350 }: TypewriterTiming = {}) {
  const reduced = useReducedMotion();
  const [text, setText] = useState("");

  useEffect(() => {
    if (!phrases.length) return;
    if (reduced) {
      setText(phrases[0]);
      return;
    }
    let phrase = 0, chars = 0, deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = phrases[phrase];
      chars += deleting ? -1 : 1;
      setText(word.slice(0, chars));
      let delay = deleting ? deleteMs : typeMs;
      if (!deleting && chars === word.length) {
        deleting = true;
        delay = holdMs;
      } else if (deleting && chars === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = pauseMs;
      }
      timer = setTimeout(tick, delay);
    };
    tick();
    return () => clearTimeout(timer);
  }, [phrases, reduced, typeMs, deleteMs, holdMs, pauseMs]);

  return text;
}
