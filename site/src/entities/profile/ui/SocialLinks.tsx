import { ActionIcon, Group, Tooltip } from "@mantine/core";
import { IconBrandGithub, IconBrandLinkedin, IconBrandYoutube, IconMail, type Icon } from "@tabler/icons-react";
import type { Links } from "../model/types";

const ITEMS: { key: keyof Links; label: string; icon: Icon; href: (v: string) => string }[] = [
  { key: "github", label: "GitHub", icon: IconBrandGithub, href: (v) => v },
  { key: "linkedin", label: "LinkedIn", icon: IconBrandLinkedin, href: (v) => v },
  { key: "youtube", label: "YouTube", icon: IconBrandYoutube, href: (v) => v },
  { key: "email", label: "Email", icon: IconMail, href: (v) => `mailto:${v}` },
];

export function SocialLinks({ links }: { links: Links }) {
  return (
    <Group gap={10} component="nav" aria-label="Social links">
      {ITEMS.map(({ key, label, icon: Icon, href }) => (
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
            <Icon size={19} stroke={1.8} />
          </ActionIcon>
        </Tooltip>
      ))}
    </Group>
  );
}
