import { Anchor } from "@mantine/core";
import { emailUrl } from "@/features/send-message";
import { useTexts } from "@/shared/i18n";
import type { MessageForm } from "../model/useMessageForm";
import classes from "./Contact.module.css";

/** How the sending went. Its place is always reserved, so nothing moves when it appears. */
export function SendStatus({ form: { status, subject, body }, address }: { form: MessageForm; address: string }) {
  const texts = useTexts("contact").status;
  const isError = status === "failed" || status === "badAddress" || status === "noMessage";
  return (
    <p role="status" className={classes.status} data-error={isError || undefined}>
      {status !== "idle" && texts[status]}
      {status === "failed" && <> <Anchor href={emailUrl(address, subject, body)} inherit>{texts.useYourEmail}</Anchor></>}
    </p>
  );
}
