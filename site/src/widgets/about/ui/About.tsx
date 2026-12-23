import { SimpleGrid, Stack, Text } from "@mantine/core";
import type { Profile } from "@/entities/profile";
import { Reveal, Section, TagList } from "@/shared/ui";

// Phrases emphasised inside the bio paragraphs.
const HIGHLIGHTS = ["Computer Science and Informatics Engineer", "4 years of experience", "Full Stack Developer", "Artificial Intelligence", "Claude Code"];

function Emphasized({ text }: { text: string }) {
  const pattern = new RegExp(`(${HIGHLIGHTS.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (
    <>
      {text.split(pattern).map((part, i) =>
        HIGHLIGHTS.includes(part) ? <Text key={i} span fw={700} c="var(--mantine-color-text)">{part}</Text> : part,
      )}
    </>
  );
}

export function About({ profile }: { profile: Profile }) {
  return (
    <Section id="about" kicker="01 · about" title="About me">
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={40}>
        <Reveal>
          <Stack gap={16}>
            {profile.about.map((p) => (
              <Text key={p.slice(0, 24)} fz={17} c="var(--app-muted)">
                <Emphasized text={p} />
              </Text>
            ))}
          </Stack>
        </Reveal>
        <Reveal>
          <Stack gap={18}>
            {profile.skills.map(([group, items]) => (
              <div key={group}>
                <Text fz={13} fw={700} tt="uppercase" lts="0.08em" c="var(--app-muted)" mb={10}>
                  {group}
                </Text>
                <TagList items={items} label={group} />
              </div>
            ))}
          </Stack>
        </Reveal>
      </SimpleGrid>
    </Section>
  );
}
