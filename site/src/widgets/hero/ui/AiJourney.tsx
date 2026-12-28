import type { AiStep } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import classes from "./AiJourney.module.css";

export function AiJourney({ steps }: { steps: AiStep[] }) {
  const texts = useTexts("hero");
  return (
    <div className={classes.journey}>
      <h2 className={classes.heading}>{texts.journey}</h2>
      <ol className={classes.steps}>
        {steps.map((step) => (
          <li key={step.title} className={classes.step} data-next={step.next || undefined}>
            <span className={classes.when}>{step.when}</span>
            <b>{step.title}</b>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
