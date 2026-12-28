import { Anchor } from "@mantine/core";
import type { Certification } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import classes from "./CertificateText.module.css";

export const issuerLine = ({ issuer, kind }: Certification) => `${issuer} · ${kind}`;

export function CertificateFacts({ facts }: { facts?: string[] }) {
  return facts ? <small className={classes.facts}>{facts.join(" · ")}</small> : null;
}

/** The way to the original certificate; the name and the picture never leave the site. */
export function VerifyLink({ certification: { title, url }, long }: { certification: Certification; long?: boolean }) {
  const texts = useTexts("education");
  if (!url) return null;
  return (
    <Anchor href={url} target="_blank" rel="noopener noreferrer" className={classes.verify} aria-label={`${texts.verifyCertificate}: ${title}`}>
      {long ? texts.verifyCertificate : texts.verify}{"\u00a0↗"}
    </Anchor>
  );
}

export function CertificateText({ certification }: { certification: Certification }) {
  return (
    <div>
      <b className={classes.name}>{certification.title}</b>
      <small className={classes.issuer}>{issuerLine(certification)}</small>
      <CertificateFacts facts={certification.facts} />
    </div>
  );
}
