import { UnstyledButton } from "@mantine/core";
import type { Certification } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { Pager, Window } from "@/shared/ui";
import { CertificateImage, CertificatePicture } from "./CertificateImage";
import { CertificateFacts, CertificateText, issuerLine, VerifyLink } from "./CertificateText";
import classes from "./CertificateWindow.module.css";

/** What the window shows: every certificate, or a single one in large. */
export type CertificateView = "all" | number;

interface CertificateWindowProps {
  items: Certification[];
  view: CertificateView;
  opened: boolean;
  /** Offers the way to the full list: only when the page does not show it already. */
  hasMore: boolean;
  onView: (view: CertificateView) => void;
  onClose: () => void;
}

export function CertificateWindow({ items, view, opened, hasMore, onView, onClose }: CertificateWindowProps) {
  const texts = useTexts("education");
  if (view === "all")
    return (
      <Window opened={opened} onClose={onClose} label={texts.title} title={texts.certifications}>
        <ul className={classes.all}>
          {items.map((c, i) => (
            <li key={c.title} data-testid="certificate">
              <CertificateImage certification={c} onOpen={() => onView(i)} />
              <div>
                <CertificateText certification={c} />
                <VerifyLink certification={c} long />
              </div>
            </li>
          ))}
        </ul>
      </Window>
    );

  const certification = items[view];
  return (
    <Window opened={opened} onClose={onClose} label={issuerLine(certification)} title={certification.title}>
      <div className={classes.large} data-testid="certificate-large"><CertificatePicture certification={certification} /></div>
      <div className={classes.info}>
        <CertificateFacts facts={certification.facts} />
        <VerifyLink certification={certification} long />
      </div>
      {items.length > 1 && (
        <div className={classes.pager}>
          <Pager label={texts.certificates} index={view} count={items.length} onChange={onView} />
          {hasMore && <UnstyledButton className={classes.back} onClick={() => onView("all")}>{texts.seeAll}</UnstyledButton>}
        </div>
      )}
    </Window>
  );
}
