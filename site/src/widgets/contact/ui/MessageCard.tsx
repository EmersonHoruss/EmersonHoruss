import { Button, Card, Textarea } from "@mantine/core";
import { useClipboard } from "@mantine/hooks";
import { IconCheck, IconCopy, IconMail } from "@tabler/icons-react";
import { useTexts } from "@/shared/i18n";
import { mailtoUrl } from "../model/mailtoUrl";
import classes from "./Contact.module.css";

interface MessageCardProps {
  email: { to: string; subject: string; body: string };
  onBody: (body: string) => void;
}

/** The message as an email: it can be edited, opened in the visitor's email or copied. */
export function MessageCard({ email, onBody }: MessageCardProps) {
  const texts = useTexts("contact");
  const clipboard = useClipboard({ timeout: 2000 });
  return (
    <Card padding={0} data-testid="message-card">
      <dl className={classes.envelope}>
        <dt>{texts.to}</dt>
        <dd>{email.to}</dd>
        <dt>{texts.subject}</dt>
        <dd>{email.subject}</dd>
      </dl>
      <Textarea
        aria-label={texts.message}
        value={email.body}
        onChange={(e) => onBody(e.currentTarget.value)}
        rows={11}
        size="md"
        classNames={{ input: classes.message }}
      />
      <div className={classes.actions}>
        <Button component="a" href={mailtoUrl(email)} size="md" radius="md" leftSection={<IconMail size={18} />}>{texts.open}</Button>
        <Button
          variant="default"
          size="md"
          radius="md"
          leftSection={clipboard.copied ? <IconCheck size={18} /> : <IconCopy size={18} />}
          onClick={() => clipboard.copy(email.body)}
        >
          {/* Both names share the place, so the button keeps its width. */}
          <span className={classes.copy} data-copied={clipboard.copied || undefined}>
            <span aria-hidden={clipboard.copied}>{texts.copy}</span>
            <span aria-hidden={!clipboard.copied}>{texts.copied}</span>
          </span>
        </Button>
      </div>
    </Card>
  );
}
