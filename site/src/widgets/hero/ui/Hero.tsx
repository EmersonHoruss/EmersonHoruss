import { Button, Container, Group, Text, Title } from "@mantine/core";
import { SocialLinks, type Profile } from "@/entities/profile";
import { DownloadCvButton } from "@/features/download-cv";
import { GradientText } from "@/shared/ui";
import { useTypewriter } from "../lib/useTypewriter";
import classes from "./Hero.module.css";

export function Hero({ profile }: { profile: Profile }) {
  const typed = useTypewriter(profile.phrases);

  return (
    <Container size="lg" component="section" id="top" className={classes.hero}>
      <Text className={classes.hi}>
        <span className={classes.wave} aria-hidden="true">👋</span> Hi, I'm
      </Text>
      <Title order={1} className={classes.name}>
        <GradientText component="span">{profile.name}</GradientText>
      </Title>
      <Text ff="monospace" className={classes.typed} aria-label={profile.phrases.join(", ")}>
        <span className={classes.prompt}>&gt;_</span> <span aria-hidden="true">{typed}</span>
        <span className={classes.caret} aria-hidden="true" />
      </Text>
      <Text c="var(--app-muted)" mb={28}>
        📍 {profile.location} · 4+ years building web software
      </Text>
      <Group gap={12} mb={24}>
        <DownloadCvButton cv={profile.cv} size="md" />
        <Button component="a" href="#projects" size="md" variant="default">
          View projects
        </Button>
      </Group>
      <SocialLinks links={profile.links} />
    </Container>
  );
}
