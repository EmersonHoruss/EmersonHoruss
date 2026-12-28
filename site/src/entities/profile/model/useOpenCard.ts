import { useEffect, useRef, useState } from "react";

/** Time to move the mouse from an icon to its card without losing it. */
const LEAVE_MS = 200;

/** One card open at a time: the mouse previews it; a click, a tap or the keyboard enters it. */
export function useOpenCard<Id>() {
  const [card, setCard] = useState<{ id: Id; entered: boolean } | null>(null);
  const timer = useRef<number>(undefined);
  const stay = () => window.clearTimeout(timer.current);
  useEffect(() => stay, []);

  const show = (id: Id, entered: boolean) => {
    stay();
    setCard({ id, entered });
  };

  return {
    isOpen: (id: Id) => card?.id === id,
    isEntered: (id: Id) => card?.id === id && card.entered,
    preview: (id: Id) => (card?.id === id ? stay() : show(id, false)),
    enter: (id: Id) => show(id, true),
    leave: () => {
      stay();
      timer.current = window.setTimeout(() => setCard(null), LEAVE_MS);
    },
    close: (id: Id) => {
      stay();
      setCard((current) => (current?.id === id ? null : current));
    },
  };
}
