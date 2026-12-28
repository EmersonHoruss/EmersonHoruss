import { Text } from "@mantine/core";
import { SocialLinks, type Links } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { Reveal, Section } from "@/shared/ui";
import { useMessageForm } from "../model/useMessageForm";
import classes from "./Contact.module.css";
import { MessageCard } from "./MessageCard";
import { ReasonPicker } from "./ReasonPicker";

/** The visitor says why they write and gets a message ready to edit and send. */
export function Contact({ links }: { links: Links }) {
  const texts = useTexts("contact");
  const form = useMessageForm(links.email);
  return (
    <Section id="contact" title={texts.title} subtitle={texts.subtitle}>
      <Reveal>
        <div className={classes.layout}>
          <div>
            <ReasonPicker selected={form.reason} onSelect={form.setReason} />
            <Text fz={15} c="var(--app-muted)" mt={24} mb={8}>{texts.elsewhere}</Text>
            <SocialLinks links={links} />
          </div>
          <MessageCard form={form} links={links} />
        </div>
      </Reveal>
    </Section>
  );
}
