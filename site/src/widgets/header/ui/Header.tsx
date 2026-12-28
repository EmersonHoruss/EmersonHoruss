import { Anchor, Box, Container, Group } from "@mantine/core";
import { DownloadCvButton } from "@/features/download-cv";
import { LanguageSwitch } from "@/features/switch-language";
import { ThemeToggle } from "@/features/toggle-theme";
import { useTexts } from "@/shared/i18n";
import classes from "./Header.module.css";

/** Ids of the sections, in the order of the page. */
const NAV_ITEMS = ["about", "projects", "stats", "experience", "education"] as const;

export function Header({ cv }: { cv?: string }) {
  const texts = useTexts("header");
  return (
    <Box component="header" className={classes.header}>
      <Container size="lg" className={classes.inner}>
        <Anchor href="#top" className={classes.brand} aria-label={texts.top}>
          &lt;EP<span>/</span>&gt;
        </Anchor>
        <Group component="nav" aria-label={texts.sections} gap={22} visibleFrom="md">
          {NAV_ITEMS.map((id) => (
            <Anchor key={id} href={`#${id}`} className={classes.link}>
              {texts.nav[id]}
            </Anchor>
          ))}
        </Group>
        <Group gap={10} ml="auto">
          <LanguageSwitch />
          <ThemeToggle />
          {cv && <DownloadCvButton cv={cv} size="sm" visibleFrom="xs" />}
        </Group>
      </Container>
    </Box>
  );
}
