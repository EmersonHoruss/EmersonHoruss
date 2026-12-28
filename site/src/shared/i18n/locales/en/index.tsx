import type { Locale } from "../../locale";
import { messages } from "./messages";

export const en: Locale = {
  name: "English",
  format: "en-US",
  flag: (
    <>
      <path fill="#fff" d="M0 0h26v18H0z" />
      <path stroke="#c8202f" strokeWidth={2} d="M0 1h26M0 5h26M0 9h26M0 13h26M0 17h26" />
      <path fill="#2b3a7a" d="M0 0h12v10H0z" />
      <path stroke="#fff" strokeWidth={1.4} strokeLinecap="round" strokeDasharray="0 3" d="M1.8 2h9M3.3 5h7M1.8 8h9" />
    </>
  ),
  messages,
};
