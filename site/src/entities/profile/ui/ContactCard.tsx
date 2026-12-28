import { Button } from "@mantine/core";
import { useClipboard } from "@mantine/hooks";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useTexts } from "@/shared/i18n";
import classes from "./SocialLinks.module.css";

interface ContactCardProps {
  /** What is copied. */
  value: string;
  /** The value as it is read, without "https://www.". */
  text: string;
  href: string;
  /** What following the link does: open, write or call. */
  action: string;
}

/** A way to get in touch: its value, to copy or to use right away. */
export function ContactCard({ value, text, href, action }: ContactCardProps) {
  const texts = useTexts("social");
  const clipboard = useClipboard({ timeout: 2000 });
  const CopyIcon = clipboard.copied ? IconCheck : IconCopy;
  const external = href.startsWith("http");
  return (
    <>
      <p className={classes.value}>{text}</p>
      <div className={classes.actions}>
        <Button size="xs" className={classes.action} leftSection={<CopyIcon size={15} />} onClick={() => clipboard.copy(value)}>
          <span aria-live="polite">{clipboard.copied ? texts.copied : texts.copy}</span>
        </Button>
        <Button component="a" href={href} target={external ? "_blank" : undefined} rel="noopener noreferrer" size="xs" className={classes.action}>
          {action}
        </Button>
      </div>
    </>
  );
}
