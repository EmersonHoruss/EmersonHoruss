import { Anchor, Button, Highlight, Text, Tooltip } from "@mantine/core";
import type { Project } from "@/entities/profile";
import { assetUrl } from "@/shared/config";
import { useTexts } from "@/shared/i18n";
import { TechList } from "@/shared/ui";
import { isIncoming } from "../model/projectStatus";
import { matchesTerm } from "../model/searchProjects";
import { PrivateLink } from "./PrivateLink";
import classes from "./ProjectsShowcase.module.css";
import { StatusPill } from "./StatusPill";

/** The labels carry an emoji for the README; here they are plain links. */
const withoutEmoji = (label: string) => label.replace(/^[^\p{L}]+/u, "");

function ProjectLinks({ project }: { project: Project }) {
  const texts = useTexts("projects");
  if (!project.links?.length)
    return <Text fz={15} c="var(--app-muted)">{isIncoming(project) ? texts.comingSoon : texts.privateClient}</Text>;
  return project.links.map(([label, url]) =>
    project.privateLinks?.includes(url) ? (
      <PrivateLink key={url} url={url}>{withoutEmoji(label)} ↗</PrivateLink>
    ) : (
      <Anchor key={url} href={url} target="_blank" rel="noopener noreferrer" fz={15} fw={600}>
        {withoutEmoji(label)} ↗
      </Anchor>
    ),
  );
}

interface ProjectDetailProps {
  project: Project;
  terms: string[];
  onArchitecture: () => void;
}

/** Every part has a reserved place (see the CSS), so nothing moves between projects or with longer texts. */
export function ProjectDetail({ project, terms, onArchitecture }: ProjectDetailProps) {
  const texts = useTexts("projects");
  return (
    <>
      <div className={classes.media} data-slot="media">
        {isIncoming(project) ? (
          <div className={classes.placeholder}>
            <span>{project.name}</span>
            {texts.screenshotSoon}
          </div>
        ) : (
          <img key={project.id} src={assetUrl(project.photo)} alt={texts.screenshotOf(project.name)} loading="lazy" />
        )}
      </div>
      <div className={classes.body}>
        <div className={classes.summary}>
          <div className={classes.meta}>
            <StatusPill project={project} />
            <Highlight highlight={terms} fz={14} c="var(--app-muted)" truncate component="span">{project.kind}</Highlight>
          </div>
          <Highlight highlight={terms} component="h3" className={classes.name} truncate data-slot="name">{project.name}</Highlight>
          <Tooltip label={project.description} multiline w={320} withArrow openDelay={150} events={{ hover: true, focus: true, touch: true }}>
            <Highlight
              highlight={terms}
              component="p"
              tabIndex={0}
              className={classes.description}
              data-slot="description"
              data-testid="project-description"
            >
              {project.description}
            </Highlight>
          </Tooltip>
        </div>
        <div className={classes.stack}>
          <Text fz={14} c="var(--app-muted)">{texts.builtWith}</Text>
          <div className={classes.tech} data-slot="tech">
            <TechList items={project.chips} size="sm" label={texts.stackOf(project.name)} isHighlighted={(name) => matchesTerm(name, terms)} />
          </div>
          <div className={classes.stackNote} data-testid="project-note">
            {project.progress?.length
              ? project.progress.map(([label, state], i) => (
                  <span key={label}>{i > 0 && " · "}<span className={classes.progress} data-state={state}>{label} {texts.progress[state]}</span></span>
                ))
              : texts.technologies(project.chips.length)}
          </div>
        </div>
      </div>
      <div className={classes.footer} data-slot="footer">
        {project.architecture && <Button radius="md" size="md" onClick={onArchitecture} className={classes.architectureButton}>{texts.architecture}</Button>}
        <div className={classes.links}><ProjectLinks project={project} /></div>
      </div>
    </>
  );
}
