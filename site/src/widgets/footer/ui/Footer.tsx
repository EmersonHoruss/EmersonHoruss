import { Box, Container, Group, Stack, Text } from "@mantine/core";
import { SocialLinks, type Links } from "@/entities/profile";
import { TagList } from "@/shared/ui";

export function Footer({ links, interests }: { links: Links; interests: string[] }) {
  return (
    <Box component="footer" mt={48} py={48} bg="var(--app-surface)" style={{ borderTop: "1px solid var(--app-border)" }}>
      <Container size="lg">
        <Group justify="space-between" align="flex-start" gap={28}>
          <Stack gap={10} maw={560}>
            <Text fz={22} fw={800}>
              Let's build something.
            </Text>
            <Text c="var(--app-muted)">Currently exploring:</Text>
            <TagList items={interests} variant="outline" size="md" label="Interests" />
          </Stack>
          <Stack gap={14}>
            <SocialLinks links={links} />
            <Text ff="monospace" fz={12} c="var(--app-muted)">
              Built with React, Mantine &amp; Vite · stats updated daily
            </Text>
          </Stack>
        </Group>
      </Container>
    </Box>
  );
}
