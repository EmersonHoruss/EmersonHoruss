import { IconArrowsDiagonal, IconCertificate } from "@tabler/icons-react";
import type { CSSProperties } from "react";
import type { Certification } from "@/entities/profile";
import { assetUrl } from "@/shared/config";
import { useTexts } from "@/shared/i18n";
import { techIcon } from "@/shared/ui";
import classes from "./CertificateImage.module.css";

/** The picture of the certificate or, without one, the icon of its technology. */
export function CertificatePicture({ certification: { image, icon } }: { certification: Certification }) {
  if (image) return <img className={classes.picture} src={assetUrl(image)} alt="" loading="lazy" />;
  const found = icon ? techIcon(icon) : undefined;
  return (
    <span className={classes.placeholder}>
      {found ? <found.icon color={found.color} aria-hidden /> : <IconCertificate size="1em" stroke={1.3} aria-hidden />}
    </span>
  );
}

interface CertificateImageProps {
  certification: Certification;
  onOpen: () => void;
  className?: string;
  style?: CSSProperties;
}

/** A small picture that opens in large. */
export function CertificateImage({ certification, onOpen, className = "", style }: CertificateImageProps) {
  const texts = useTexts("education");
  return (
    <button
      type="button"
      className={`${classes.button} ${className}`}
      style={style}
      aria-label={`${texts.openImage} ${certification.title}`}
      aria-haspopup="dialog"
      onClick={onOpen}
      data-testid="certificate-image"
    >
      <CertificatePicture certification={certification} />
      <span className={classes.zoom} aria-hidden><IconArrowsDiagonal size={17} /></span>
    </button>
  );
}
