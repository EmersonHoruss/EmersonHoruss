import { ActionIcon, Tooltip, useComputedColorScheme, useMantineColorScheme } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

/** Day / night switch. Mantine persists the choice; until then it follows the system setting. */
export function ThemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const scheme = useComputedColorScheme("dark", { getInitialValueInEffect: false });
  const next = scheme === "dark" ? "light" : "dark";
  const label = next === "light" ? "Switch to day mode" : "Switch to night mode";

  return (
    <Tooltip label={label} withArrow>
      <ActionIcon variant="default" size={38} radius="xl" aria-label={label} onClick={() => setColorScheme(next)}>
        {scheme === "dark" ? <IconSun size={18} stroke={2} /> : <IconMoon size={18} stroke={2} />}
      </ActionIcon>
    </Tooltip>
  );
}
