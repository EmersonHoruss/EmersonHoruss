import { Box, Container, Group, Text } from "@mantine/core";
import { useTexts } from "@/shared/i18n";
import { TagList } from "@/shared/ui";

/** Closes the page; the ways to get in touch are in the contact section, right above. */
export function Footer({ interests }: { interests: string[] }) {
  const texts = useTexts("footer");
  return (
    <Box component="footer" py={28} bg="var(--app-surface)" style={{ borderTop: "1px solid var(--app-border)" }}>
      <Container size="lg">
        <Group gap={12}>
          <Text fz={15} c="var(--app-muted)">{texts.exploring}</Text>
          <TagList items={interests} variant="outline" size="md" label={texts.interests} />
        </Group>
        <Text ff="monospace" fz={12} c="var(--app-muted)" mt={16}>{texts.builtWith}</Text>
      </Container>
    </Box>
  );
}
