import { Button } from "@mantine/core";
import { useState, type CSSProperties } from "react";
import type { Certification } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { CertificateImage } from "./CertificateImage";
import { CertificateText, VerifyLink } from "./CertificateText";
import { CertificateWindow, type CertificateView } from "./CertificateWindow";
import classes from "./Certifications.module.css";

const PLACES = 4;

/**
 * A pile of certificates beside the list of their names. The list has four places: with more
 * certificates, the fourth one is the button that shows all of them.
 */
export function Certifications({ items }: { items: Certification[] }) {
  const texts = useTexts("education");
  const [opened, setOpened] = useState(false);
  const [view, setView] = useState<CertificateView>("all");
  const pile = items.slice(0, PLACES);
  const listed = items.length > PLACES ? items.slice(0, PLACES - 1) : items;
  const hidden = items.length - listed.length;

  const open = (next: CertificateView) => {
    setView(next);
    setOpened(true);
  };

  return (
    <div className={classes.layout}>
      <div className={classes.pile} style={{ "--papers": pile.length } as CSSProperties}>
        {pile.map((c, i) => (
          <CertificateImage key={c.title} certification={c} onOpen={() => open(i)} className={classes.paper} style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
      <ul className={classes.list} aria-label={texts.certifications}>
        {listed.map((c) => (
          <li key={c.title} data-testid="certificate">
            <CertificateText certification={c} />
            <VerifyLink certification={c} />
          </li>
        ))}
        {hidden > 0 && (
          <li>
            <Button variant="default" radius="md" aria-haspopup="dialog" onClick={() => open("all")}>
              <span className={classes.more}>+{hidden}</span>{texts.showAll}
            </Button>
          </li>
        )}
      </ul>
      <CertificateWindow items={items} view={view} opened={opened} hasMore={hidden > 0} onView={setView} onClose={() => setOpened(false)} />
    </div>
  );
}
