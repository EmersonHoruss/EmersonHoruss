import { ActionIcon, Group, Popover } from "@mantine/core";
import type { PointerEvent } from "react";
import type { IconType } from "react-icons";
import { FaLinkedin, FaPhone } from "react-icons/fa6";
import { SiGithub, SiGmail, SiYoutube } from "react-icons/si";
import { useTexts } from "@/shared/i18n";
import type { Links } from "../model/types";
import { useOpenCard } from "../model/useOpenCard";
import { ContactCard } from "./ContactCard";
import classes from "./SocialLinks.module.css";

interface ContactItem {
  key: keyof Links;
  /** Name of the site; the phone has none, so its label is translated. */
  name?: string;
  icon: IconType;
  color?: string;
  action: "open" | "write" | "call";
  href?: (value: string) => string;
}

const ITEMS: ContactItem[] = [
  { key: "github", name: "GitHub", icon: SiGithub, action: "open" },
  { key: "linkedin", name: "LinkedIn", icon: FaLinkedin, color: "light-dark(#0a66c2, #4a9eea)", action: "open" },
  { key: "youtube", name: "YouTube", icon: SiYoutube, color: "#ff0000", action: "open" },
  { key: "email", name: "Gmail", icon: SiGmail, color: "#ea4335", action: "write", href: (v) => `mailto:${v}` },
  { key: "phone", icon: FaPhone, color: "var(--app-good)", action: "call", href: (v) => `tel:${v.replace(/[^+\d]/g, "")}` },
];

const displayValue = (value: string) => value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Icons that show their value in a card, to copy it or to use it. */
export function SocialLinks({ links }: { links: Links }) {
  const texts = useTexts("social");
  const card = useOpenCard<keyof Links>();
  return (
    <Group gap={10} component="nav" aria-label={texts.title}>
      {ITEMS.map(({ key, name, icon: Icon, color, action, href }) => {
        const value = links[key];
        const text = displayValue(value);
        // A finger also "enters" what it touches: only a mouse previews.
        const hover = {
          onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && card.preview(key),
          onPointerLeave: (e: PointerEvent) => e.pointerType === "mouse" && card.leave(),
        };
        return (
          <Popover
            key={key}
            opened={card.isOpen(key)}
            onDismiss={() => card.close(key)}
            trapFocus={card.isEntered(key)}
            returnFocus={card.isEntered(key)}
            position="top"
            withArrow
            shadow="md"
            radius="md"
          >
            <Popover.Target>
              <ActionIcon variant="default" size={42} radius="xl" aria-label={`${name ?? texts.phone}: ${text}`} onClick={() => card.enter(key)} {...hover}>
                <Icon size={19} color={color} />
              </ActionIcon>
            </Popover.Target>
            <Popover.Dropdown className={classes.card} {...hover}>
              <ContactCard value={value} text={text} href={href ? href(value) : value} action={texts[action]} />
            </Popover.Dropdown>
          </Popover>
        );
      })}
    </Group>
  );
}
