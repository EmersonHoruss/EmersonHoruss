import { IconBriefcase, IconChartBar, IconHome, IconLayoutGrid, IconMail, IconSchool, IconUser, type Icon } from "@tabler/icons-react";
import type { SectionId } from "../model/sections";

export const SECTION_ICONS: Record<SectionId, Icon> = {
  top: IconHome,
  about: IconUser,
  projects: IconLayoutGrid,
  stats: IconChartBar,
  experience: IconBriefcase,
  education: IconSchool,
  contact: IconMail,
};
