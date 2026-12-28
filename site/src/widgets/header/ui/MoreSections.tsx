import { Drawer } from "@mantine/core";
import { useTexts } from "@/shared/i18n";
import { MORE_SECTIONS, type SectionId } from "../model/sections";
import classes from "./MoreSections.module.css";
import { SECTION_ICONS } from "./sectionIcons";

interface MoreSectionsProps {
  opened: boolean;
  onClose: () => void;
  active?: SectionId;
}

/** The sections with no place in the bottom menu: a panel that rises from it to the middle of the screen. */
export function MoreSections({ opened, onClose, active }: MoreSectionsProps) {
  const texts = useTexts("header");
  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="bottom"
      hiddenFrom="md"
      zIndex={40} // behind the bottom menu (50), which stays usable
      withCloseButton={false}
      aria-label={texts.moreSections}
      classNames={{ inner: classes.inner, content: classes.content, body: classes.body }}
    >
      <nav aria-label={texts.moreSections} className={classes.list} data-testid="more-sections">
        {MORE_SECTIONS.map((id) => {
          const SectionIcon = SECTION_ICONS[id];
          return (
            <a key={id} href={`#${id}`} className={classes.item} aria-current={id === active || undefined} onClick={onClose}>
              <SectionIcon size={24} stroke={1.8} aria-hidden />
              {texts.nav[id]}
            </a>
          );
        })}
      </nav>
    </Drawer>
  );
}
