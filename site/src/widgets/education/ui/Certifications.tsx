import { Anchor, Button } from "@mantine/core";
import { IconCertificate } from "@tabler/icons-react";
import { useState } from "react";
import type { Certification } from "@/entities/profile";
import { techIcon } from "@/shared/ui";
import classes from "./Education.module.css";

/** With more than these, the rest waits behind a button. */
const VISIBLE = 6;

function CertificationIcon({ name }: { name?: string }) {
  const found = name ? techIcon(name) : undefined;
  return found ? <found.icon color={found.color} aria-hidden /> : <IconCertificate size={24} aria-hidden />;
}

export function Certifications({ items }: { items: Certification[] }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <ul className={classes.grid} aria-label="Certifications and courses">
        {(isOpen ? items : items.slice(0, VISIBLE)).map(({ title, issuer, kind, icon, url }) => (
          <li key={title} data-testid="certificate">
            <span className={classes.icon}><CertificationIcon name={icon} /></span>
            <span>
              {url ? <Anchor href={url} target="_blank" rel="noopener noreferrer" className={classes.name}>{title} ↗</Anchor> : <b className={classes.name}>{title}</b>}
              <small>{issuer} · {kind}</small>
            </span>
          </li>
        ))}
      </ul>
      {items.length > VISIBLE && (
        <Button variant="default" radius="md" mt={18} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "Show fewer" : `Show all ${items.length}`}
        </Button>
      )}
    </div>
  );
}
