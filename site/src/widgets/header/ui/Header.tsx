import { Anchor, Box, Container, Group } from "@mantine/core";
import { DownloadCvButton } from "@/features/download-cv";
import { ThemeToggle } from "@/features/toggle-theme";
import classes from "./Header.module.css";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#stats", label: "Stats" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
];

export function Header({ cv }: { cv?: string }) {
  return (
    <Box component="header" className={classes.header}>
      <Container size="lg" className={classes.inner}>
        <Anchor href="#top" className={classes.brand} aria-label="Back to top">
          &lt;EP<span>/</span>&gt;
        </Anchor>
        <Group component="nav" aria-label="Sections" gap={22} visibleFrom="md">
          {NAV_ITEMS.map((item) => (
            <Anchor key={item.href} href={item.href} className={classes.link}>
              {item.label}
            </Anchor>
          ))}
        </Group>
        <Group gap={10} ml="auto">
          <ThemeToggle />
          {cv && <DownloadCvButton cv={cv} size="sm" visibleFrom="xs" />}
        </Group>
      </Container>
    </Box>
  );
}
