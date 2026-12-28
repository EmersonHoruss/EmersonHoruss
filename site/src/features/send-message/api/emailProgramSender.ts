import { emailUrl } from "../lib/messageLinks";
import type { Message, MessageSender } from "./messageSender";

/** Opens the visitor's email program. Needs no service, but it does nothing for those who have no program set up. */
export class EmailProgramSender implements MessageSender {
  readonly needsFrom = false;

  async send({ to, subject, body }: Message) {
    window.location.assign(emailUrl(to, subject, body));
    return "handedOver" as const;
  }
}
