import { Anchor, AspectRatio, Badge, Card, Group, Image, Stack, Text, Tooltip } from "@mantine/core";
import type { Project } from "@/entities/profile";
import { assetUrl } from "@/shared/config";
import { GradientText, TechList } from "@/shared/ui";
import classes from "./ProjectsShowcase.module.css";

const isIncoming = (p: Project) => p.status === "INCOMING";

function ProgressPills({ progress }: { progress: NonNullable<Project["progress"]> }) {
  return (
    <Group gap={8}>
      {progress.map(([label, state]) => (
        <Badge
          key={label}
          variant="outline"
          size="lg"
          className={classes.progress}
          data-state={state === "done" ? "done" : "wip"}
          leftSection={<span className={classes.progressDot} />}
        >
          {label} · {state}
        </Badge>
      ))}
    </Group>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (project.links?.length)
    return (
      <Group gap="6px 16px" mt="auto" pt={6}>
        {project.links.map(([label, url]) => (
          <Anchor key={url} href={url} target="_blank" rel="noopener noreferrer" fz={14} fw={600}>
            {label}
          </Anchor>
        ))}
      </Group>
    );
  return (
    <Text fz={14} c="var(--app-muted)" mt="auto" pt={6}>
      {isIncoming(project) ? "⏳ Coming soon" : "🔒 Private repository, built for a client"}
    </Text>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const incoming = isIncoming(project);
  return (
    <Card className={classes.card} padding={0} component="article" aria-label={project.name}>
      <Card.Section className={classes.media}>
        <AspectRatio ratio={2}>
          <Image src={assetUrl(project.photo)} alt={incoming ? "" : `${project.name} screenshot`} loading="lazy" />
        </AspectRatio>
        <span className={classes.status} data-incoming={incoming || undefined}>
          {project.status}
        </span>
      </Card.Section>
      <Stack gap={12} p={22} className={classes.body}>
        <div>
          <GradientText component="h3" fz={24} fw={800} m={0}>
            {project.name}
          </GradientText>
          <Text fz={13} fw={600} tt="uppercase" lts="0.04em" c="var(--app-muted)">
            {project.kind}
          </Text>
        </div>
        <Tooltip label={project.description} multiline w={320} withArrow openDelay={150} events={{ hover: true, focus: true, touch: true }}>
          <Text lineClamp={2} tabIndex={0} className={classes.description} data-testid="project-description">
            {project.description}
          </Text>
        </Tooltip>
        {project.progress && <ProgressPills progress={project.progress} />}
        <TechList items={project.chips} size="sm" label={`${project.name} stack`} />
        <ProjectLinks project={project} />
      </Stack>
    </Card>
  );
}
