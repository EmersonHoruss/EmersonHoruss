import { ActionIcon, Tooltip, useComputedColorScheme, useMantineColorScheme } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTexts } from "@/shared/i18n";

/** Day / night switch. Mantine persists the choice; until then it follows the system setting. */
export function ThemeToggle() {
  const texts = useTexts("theme");
  const { setColorScheme } = useMantineColorScheme();
  const scheme = useComputedColorScheme("dark", { getInitialValueInEffect: false });
  const next = scheme === "dark" ? "light" : "dark";
  const label = next === "light" ? texts.toDay : texts.toNight;

  return (
    <Tooltip label={label} withArrow>
      <ActionIcon variant="default" size={38} radius="xl" aria-label={label} onClick={() => setColorScheme(next)}>
        {scheme === "dark" ? <IconSun size={18} stroke={2} /> : <IconMoon size={18} stroke={2} />}
      </ActionIcon>
    </Tooltip>
  );
}
