import { Box } from "@mantine/core";
import { IconBriefcase, IconChartBar, IconLayoutGrid, IconSchool, IconUser, type Icon } from "@tabler/icons-react";
import { useTexts } from "@/shared/i18n";
import { SECTIONS, type SectionId } from "../model/sections";
import { useActiveSection } from "../model/useActiveSection";
import classes from "./BottomNav.module.css";

const ICONS: Record<SectionId, Icon> = {
  about: IconUser,
  projects: IconLayoutGrid,
  stats: IconChartBar,
  experience: IconBriefcase,
  education: IconSchool,
};

/** The menu of small screens: always at hand at the bottom, with the current section marked. */
export function BottomNav() {
  const texts = useTexts("header");
  const active = useActiveSection();
  return (
    <Box component="nav" aria-label={texts.sections} className={classes.bar} hiddenFrom="md" data-testid="bottom-nav">
      {SECTIONS.map((id) => {
        const SectionIcon = ICONS[id];
        return (
          <a key={id} href={`#${id}`} className={classes.item} aria-current={id === active || undefined}>
            <span className={classes.icon}><SectionIcon size={22} stroke={1.8} aria-hidden /></span>
            {texts.nav[id]}
          </a>
        );
      })}
    </Box>
  );
}
