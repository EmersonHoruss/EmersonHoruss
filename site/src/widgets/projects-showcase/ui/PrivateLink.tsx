import { Anchor, Popover, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import type { ReactNode } from "react";
import { useTexts } from "@/shared/i18n";

/**
 * Link to a private repository. GitHub shows a 404 to anyone without access, so this explains it first.
 * The site cannot know who is signed in to GitHub: people with access can still go on.
 */
export function PrivateLink({ url, children }: { url: string; children: ReactNode }) {
  const texts = useTexts("projects");
  const [opened, message] = useDisclosure(false);
  return (
    <Popover opened={opened} onDismiss={message.close} width={270} position="top" withArrow shadow="md" radius="md">
      <Popover.Target>
        <Anchor
          component="button"
          type="button"
          fz={15}
          fw={600}
          onClick={message.toggle}
          onKeyDown={(e) => e.key === "Escape" && message.close()} // focus stays on the link, outside the message
        >
          {children}
        </Anchor>
      </Popover.Target>
      <Popover.Dropdown>
        <Text role="alert" fz={15} fw={700}>{texts.isPrivate}</Text>
        <Text fz={14} c="var(--app-muted)" mb={6}>{texts.needsPermission}</Text>
        <Anchor href={url} target="_blank" rel="noopener noreferrer" fz={14} fw={600}>{texts.haveAccess}</Anchor>
      </Popover.Dropdown>
    </Popover>
  );
}
