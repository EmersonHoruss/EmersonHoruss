import { ActionIcon, Menu } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { LANGUAGES, LOCALES, useLanguage, useTexts, type Language } from "@/shared/i18n";
import classes from "./LanguageSwitch.module.css";

const Flag = ({ language }: { language: Language }) => (
  <svg viewBox="0 0 26 18" className={classes.flag} data-flag={language} aria-hidden>{LOCALES[language].flag}</svg>
);

/** The flag of the current language; it opens the list to change it. */
export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  const { current } = useTexts("language");
  return (
    <Menu position="bottom-end" radius="md" shadow="md" withArrow width={170}>
      <Menu.Target>
        <ActionIcon variant="default" size={38} radius="xl" aria-label={current} title={current}>
          <Flag language={language} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        {LANGUAGES.map((l) => (
          <Menu.Item
            key={l}
            lang={l}
            fz={16}
            aria-current={l === language || undefined}
            leftSection={<Flag language={l} />}
            rightSection={l === language && <IconCheck size={17} aria-hidden />}
            onClick={() => setLanguage(l)}
          >
            {LOCALES[l].name}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
