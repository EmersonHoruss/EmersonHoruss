import { Card, SimpleGrid, Text } from "@mantine/core";
import type { School } from "@/entities/profile";
import { Reveal, Section, TagList } from "@/shared/ui";

export function Education({ schools, certifications }: { schools: School[]; certifications: string[] }) {
  return (
    <Section id="education" kicker="05 · education" title="Education">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={20}>
        {schools.map((s) => (
          <Reveal key={s.title}>
            <Card h="100%" data-testid="school">
              <Text fz={13} fw={700} tt="uppercase" lts="0.07em" c={s.current ? "var(--app-accent)" : "var(--app-muted)"}>
                {s.dates}
              </Text>
              <Text component="h3" fz={20} fw={700} mt={6} mb={4}>{s.title}</Text>
              <Text fw={600} c="var(--app-accent2)">{s.school}</Text>
              <Text c="var(--app-muted)" mt={10}>{s.note}</Text>
            </Card>
          </Reveal>
        ))}
      </SimpleGrid>
      <Reveal>
        <Text fz={13} fw={700} tt="uppercase" lts="0.08em" c="var(--app-muted)" mt={36} mb={14} component="h3">
          Certifications &amp; courses
        </Text>
        <TagList items={certifications.map((c) => `✓ ${c}`)} label="Certifications" />
      </Reveal>
    </Section>
  );
}
