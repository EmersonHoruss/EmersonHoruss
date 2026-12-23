import { ActionIcon, Button, Group, Tooltip } from "@mantine/core";
import { IconPhone } from "@tabler/icons-react";
import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiGmail, SiYoutube } from "react-icons/si";
import type { Links } from "../model/types";

const ITEMS: { key: Exclude<keyof Links, "phone">; label: string; icon: IconType; color?: string; href: (v: string) => string }[] = [
  { key: "github", label: "GitHub", icon: SiGithub, href: (v) => v },
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedin, color: "light-dark(#0a66c2, #4a9eea)", href: (v) => v },
  { key: "youtube", label: "YouTube", icon: SiYoutube, color: "#ff0000", href: (v) => v },
  { key: "email", label: "Gmail", icon: SiGmail, color: "#ea4335", href: (v) => `mailto:${v}` },
];

export function SocialLinks({ links }: { links: Links }) {
  return (
    <Group gap={10} component="nav" aria-label="Social links">
      {ITEMS.map(({ key, label, icon: Icon, color, href }) => (
        <Tooltip key={key} label={label} withArrow>
          <ActionIcon
            component="a"
            href={href(links[key])}
            target={key === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            variant="default"
            size={42}
            radius="xl"
            aria-label={label}
          >
            <Icon size={19} color={color} />
          </ActionIcon>
        </Tooltip>
      ))}
      <Button
        component="a"
        href={`tel:${links.phone.replace(/[^+\d]/g, "")}`}
        variant="default"
        h={42}
        px={16}
        radius="xl"
        leftSection={<IconPhone size={18} stroke={1.8} color="var(--app-good)" />}
      >
        {links.phone}
      </Button>
    </Group>
  );
}
