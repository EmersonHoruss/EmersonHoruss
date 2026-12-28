import "dayjs/locale/es"; // month names of the calendar
import type { Locale } from "../../locale";
import { messages } from "./messages";

export const es: Locale = {
  name: "Español",
  format: "es-MX",
  flag: (
    <>
      <path fill="#c60b1e" d="M0 0h26v18H0z" />
      <path fill="#ffc400" d="M0 4.5h26v9H0z" />
      <path fill="#ad1519" d="M6 7h4v3.2a2 2 0 0 1-4 0z" />
    </>
  ),
  messages,
  technologies: {
    "visión por computadora": "computer vision",
    "agentes de ia": "ai agents",
    "automatización": "automation",
  },
};
