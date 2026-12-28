import { Text } from "@mantine/core";
import { IconBriefcase, IconCode, IconMessageCircle, type Icon } from "@tabler/icons-react";
import { useTexts } from "@/shared/i18n";
import { OptionButton } from "@/shared/ui";
import { REASONS, type Reason } from "../model/reasons";
import classes from "./Contact.module.css";

const ICONS: Record<Reason, Icon> = { job: IconBriefcase, project: IconCode, hello: IconMessageCircle };

export function ReasonPicker({ selected, onSelect }: { selected: Reason; onSelect: (reason: Reason) => void }) {
  const texts = useTexts("contact");
  return (
    <>
      <Text fz={15} c="var(--app-muted)" mb={8}>{texts.question}</Text>
      <div className={classes.reasons} role="group" aria-label={texts.question}>
        {REASONS.map((reason) => {
          const ReasonIcon = ICONS[reason];
          return (
            <OptionButton key={reason} selected={reason === selected} className={classes.reason} onClick={() => onSelect(reason)}>
              <ReasonIcon size={22} stroke={1.8} color="var(--app-accent)" aria-hidden />
              {texts.reasons[reason].label}
            </OptionButton>
          );
        })}
      </div>
    </>
  );
}
