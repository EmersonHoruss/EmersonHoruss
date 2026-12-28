import { ActionIcon, Button, Card, Textarea, Tooltip } from "@mantine/core";
import { useClipboard } from "@mantine/hooks";
import { IconCheck, IconCopy, IconMail } from "@tabler/icons-react";
import { SiWhatsapp } from "react-icons/si";
import type { Links } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { emailUrl, whatsappUrl, type Message } from "../model/messageLinks";
import classes from "./Contact.module.css";

interface MessageCardProps {
  message: Message;
  links: Pick<Links, "email" | "phone">;
  onBody: (body: string) => void;
}

/** The message, ready to edit and to send by email or WhatsApp. */
export function MessageCard({ message, links, onBody }: MessageCardProps) {
  const texts = useTexts("contact");
  const clipboard = useClipboard({ timeout: 2000 });
  const copyLabel = clipboard.copied ? texts.copied : texts.copy;
  return (
    <Card padding={0} data-testid="message-card">
      <dl className={classes.envelope}>
        <dt>{texts.to}</dt>
        <dd>{links.email}</dd>
        <dt>{texts.subject}</dt>
        <dd>{message.subject}</dd>
      </dl>
      <Textarea
        aria-label={texts.message}
        value={message.body}
        onChange={(e) => onBody(e.currentTarget.value)}
        rows={11}
        size="md"
        classNames={{ input: classes.message }}
      />
      <div className={classes.actions}>
        <Button component="a" href={emailUrl(links.email, message)} size="md" radius="md" leftSection={<IconMail size={18} />}>
          {texts.sendEmail}
        </Button>
        <Button
          component="a"
          href={whatsappUrl(links.phone, message)}
          target="_blank"
          rel="noopener noreferrer"
          variant="default"
          size="md"
          radius="md"
          leftSection={<SiWhatsapp size={18} color="light-dark(#1a9e4b, #25d366)" />}
        >
          {texts.sendWhatsapp}
        </Button>
        <Tooltip label={copyLabel} withArrow>
          <ActionIcon variant="default" size={42} radius="md" aria-label={copyLabel} onClick={() => clipboard.copy(message.body)}>
            {clipboard.copied ? <IconCheck size={19} color="var(--app-good)" /> : <IconCopy size={19} />}
          </ActionIcon>
        </Tooltip>
      </div>
    </Card>
  );
}
