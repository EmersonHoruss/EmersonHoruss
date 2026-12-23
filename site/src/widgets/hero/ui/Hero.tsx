import { Button, Container, Group, SimpleGrid, Text, Title } from "@mantine/core";
import { SocialLinks, type Profile } from "@/entities/profile";
import { DownloadCvButton } from "@/features/download-cv";
import { GradientText, Reveal } from "@/shared/ui";
import { useTypewriter } from "../lib/useTypewriter";
import { TerminalCard } from "./TerminalCard";
import classes from "./Hero.module.css";

export function Hero({ profile }: { profile: Profile }) {
  const typed = useTypewriter(profile.phrases);

  return (
    <Container size="lg" component="section" id="top" className={classes.hero}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={48} verticalSpacing={36} style={{ alignItems: "center" }}>
        <div>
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
        </div>
        <Reveal>
          <TerminalCard
            variable="emerson"
            fields={[
              { key: "role", value: "Full Stack Developer" },
              { key: "location", value: profile.location },
              { key: "experience", value: "4+ years" },
              { key: "stack", value: ["React", "Angular", "NestJS", "C#"] },
              { key: "focus", value: profile.phrases.slice(1, 3) },
              { key: "openToWork", value: true },
            ]}
            comment="building software, end to end."
          />
        </Reveal>
      </SimpleGrid>
    </Container>
  );
}
