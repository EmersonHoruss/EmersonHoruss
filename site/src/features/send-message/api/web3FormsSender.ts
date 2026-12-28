import { WEB3FORMS_API_URL } from "@/shared/config";
import { fetchJson } from "@/shared/lib";
import type { Message, MessageSender } from "./messageSender";

const TIMEOUT_MS = 15_000;

/** Delivers the message with https://web3forms.com, to the inbox its access key belongs to. */
export class Web3FormsSender implements MessageSender {
  readonly needsFrom = true;

  constructor(private readonly accessKey: string, private readonly apiUrl: string = WEB3FORMS_API_URL) {}

  async send({ from, subject, body }: Message) {
    const form = new FormData();
    form.set("access_key", this.accessKey);
    form.set("email", from); // the service uses it as the address to reply to
    form.set("subject", subject);
    form.set("message", body);
    const { success } = await fetchJson<{ success: boolean }>(this.apiUrl, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: form,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!success) throw new Error("Web3Forms did not accept the message");
    return "sent" as const;
  }
}
