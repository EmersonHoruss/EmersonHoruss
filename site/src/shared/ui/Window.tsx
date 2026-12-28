import { Modal } from "@mantine/core";
import type { ReactNode } from "react";
import { useTexts } from "../i18n";
import classes from "./Window.module.css";

interface WindowProps {
  opened: boolean;
  onClose: () => void;
  /** Small text above the title: what kind of content this is. */
  label: string;
  title: string;
  children: ReactNode;
}

/** The only modal of the site: every window shares its size, colors, header and spacing. */
export function Window({ opened, onClose, label, title, children }: WindowProps) {
  const texts = useTexts("common");
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size={1040}
      radius="lg"
      centered
      title={<><span className={classes.label}>{label}</span>{title}</>}
      closeButtonProps={{ "aria-label": texts.close, size: "lg" }}
      classNames={{ content: classes.content, header: classes.header, title: classes.title, body: classes.body }}
    >
      {children}
    </Modal>
  );
}
