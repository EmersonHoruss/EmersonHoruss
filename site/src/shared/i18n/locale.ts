import type { ReactNode } from "react";
import type { Messages } from "./locales/en/messages";

/** Everything the site needs to know about a language. */
export interface Locale {
  /** The language in its own words, so anyone can find theirs. */
  name: string;
  /** How numbers and dates are written, e.g. "es-MX". */
  format: string;
  /** Drawing inside a 26×18 box. Not an emoji: Windows shows those flags as letters. */
  flag: ReactNode;
  messages: Messages;
  /** Technologies with a translated name -> their English one, both in lowercase, to find their icon. */
  technologies?: Record<string, string>;
}
