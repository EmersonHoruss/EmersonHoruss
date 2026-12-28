import { Box, UnstyledButton } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconDots, type Icon } from "@tabler/icons-react";
import { useTexts } from "@/shared/i18n";
import { MAIN_SECTIONS, MORE_SECTIONS } from "../model/sections";
import { useActiveSection } from "../model/useActiveSection";
import classes from "./BottomNav.module.css";
import { MoreSections } from "./MoreSections";
import { SECTION_ICONS } from "./sectionIcons";

const ItemContent = ({ icon: ItemIcon, name }: { icon: Icon; name: string }) => (
  <>
    <span className={classes.icon}><ItemIcon size={22} stroke={1.8} aria-hidden /></span>
    {name}
  </>
);

/** The menu of small screens: always at hand at the bottom, with the current section marked. */
export function BottomNav() {
  const texts = useTexts("header");
  const active = useActiveSection();
  const [opened, more] = useDisclosure(false);
  const isInMore = active !== undefined && MORE_SECTIONS.includes(active);
  return (
    <>
      <Box component="nav" aria-label={texts.sections} className={classes.bar} hiddenFrom="md" data-testid="bottom-nav">
        {MAIN_SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} className={classes.item} aria-current={id === active || undefined} onClick={more.close}>
            <ItemContent icon={SECTION_ICONS[id]} name={texts.nav[id]} />
          </a>
        ))}
        <UnstyledButton
          className={classes.item}
          aria-haspopup="dialog"
          aria-expanded={opened}
          data-current={isInMore || undefined}
          onClick={more.toggle}
        >
          <ItemContent icon={IconDots} name={texts.more} />
        </UnstyledButton>
      </Box>
      <MoreSections opened={opened} onClose={more.close} active={active} />
    </>
  );
}
