import { ActionIcon, Group, Tooltip } from "@mantine/core";
import type { IconType } from "react-icons";
import { FaLinkedin, FaPhone } from "react-icons/fa6";
import { SiGithub, SiGmail, SiYoutube } from "react-icons/si";
import type { Links } from "../model/types";

interface ContactItem {
  key: keyof Links;
  label: string;
  icon: IconType;
  color?: string;
  href?: (value: string) => string;
}

const ITEMS: ContactItem[] = [
  { key: "github", label: "GitHub", icon: SiGithub },
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedin, color: "light-dark(#0a66c2, #4a9eea)" },
  { key: "youtube", label: "YouTube", icon: SiYoutube, color: "#ff0000" },
  { key: "email", label: "Gmail", icon: SiGmail, color: "#ea4335", href: (v) => `mailto:${v}` },
  { key: "phone", label: "Phone", icon: FaPhone, color: "var(--app-good)", href: (v) => `tel:${v.replace(/[^+\d]/g, "")}` },
];

const displayValue = (value: string) => value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function SocialLinks({ links }: { links: Links }) {
  return (
    <Group gap={10} component="nav" aria-label="Social links">
      {ITEMS.map(({ key, label, icon: Icon, color, href }) => {
        const text = `${label}: ${displayValue(links[key])}`;
        return (
          <Tooltip key={key} label={text} withArrow multiline maw="90vw" style={{ overflowWrap: "anywhere" }} events={{ hover: true, focus: true, touch: true }}>
            <ActionIcon
              component="a"
              href={href ? href(links[key]) : links[key]}
              target={href ? undefined : "_blank"}
              rel="noopener noreferrer"
              variant="default"
              size={42}
              radius="xl"
              aria-label={text}
            >
              <Icon size={19} color={color} />
            </ActionIcon>
          </Tooltip>
        );
      })}
    </Group>
  );
}
