import { ActionIcon, Button, Card, Textarea, TextInput, Tooltip } from "@mantine/core";
import { useClipboard } from "@mantine/hooks";
import { IconCheck, IconCopy, IconMail } from "@tabler/icons-react";
import type { FormEvent } from "react";
import { SiWhatsapp } from "react-icons/si";
import type { Links } from "@/entities/profile";
import { whatsappUrl } from "@/features/send-message";
import { useTexts } from "@/shared/i18n";
import type { MessageForm } from "../model/useMessageForm";
import classes from "./Contact.module.css";
import { SendStatus } from "./SendStatus";

/** Bots fill in every field they find; people never see this one. */
const TRAP = "website";

interface MessageCardProps {
  form: MessageForm;
  links: Pick<Links, "email" | "phone">;
}

/** The message, ready to edit and to send by email or WhatsApp. */
export function MessageCard({ form, links }: MessageCardProps) {
  const texts = useTexts("contact");
  const clipboard = useClipboard({ timeout: 2000 });
  const copyLabel = clipboard.copied ? texts.copied : texts.copy;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!new FormData(event.currentTarget).get(TRAP)) void form.send();
  };

  return (
    <Card component="form" noValidate onSubmit={submit} padding={0} data-testid="message-card">
      <input name={TRAP} hidden tabIndex={-1} autoComplete="off" />
      <dl className={classes.envelope}>
        {form.needsFrom && (
          <>
            <dt>{texts.from}</dt>
            <dd>
              <TextInput
                type="email"
                autoComplete="email"
                aria-label={texts.yourEmail}
                placeholder={texts.yourEmail}
                value={form.from}
                onChange={(e) => form.setFrom(e.currentTarget.value)}
                error={form.status === "badAddress"}
                radius="md"
                size="md"
              />
            </dd>
          </>
        )}
        <dt>{texts.to}</dt>
        <dd>{links.email}</dd>
        <dt>{texts.subject}</dt>
        <dd>{form.subject}</dd>
      </dl>
      <div className={classes.writing}>
        <Textarea
          aria-label={texts.message}
          value={form.body}
          onChange={(e) => form.setBody(e.currentTarget.value)}
          rows={11}
          size="md"
          classNames={{ input: classes.message }}
        />
        <Tooltip label={copyLabel} withArrow>
          <ActionIcon variant="default" size={38} radius="md" className={classes.copy} aria-label={copyLabel} onClick={() => clipboard.copy(form.body)}>
            {clipboard.copied ? <IconCheck size={19} color="var(--app-good)" /> : <IconCopy size={19} />}
          </ActionIcon>
        </Tooltip>
      </div>
      <div className={classes.actions}>
        <Button type="submit" size="md" radius="md" leftSection={<IconMail size={18} />} loading={form.status === "sending"} disabled={form.status === "sent"}>
          {texts.sendEmail}
        </Button>
        <Button
          component="a"
          href={whatsappUrl(links.phone, form.body)}
          target="_blank"
          rel="noopener noreferrer"
          variant="default"
          size="md"
          radius="md"
          leftSection={<SiWhatsapp size={18} color="light-dark(#1a9e4b, #25d366)" />}
        >
          {texts.sendWhatsapp}
        </Button>
        {form.needsFrom && <SendStatus form={form} address={links.email} />}
      </div>
    </Card>
  );
}
