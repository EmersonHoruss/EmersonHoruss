import { Text } from "@mantine/core";
import { SocialLinks, type Links } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { Reveal, Section } from "@/shared/ui";
import { useDraft } from "../model/useDraft";
import classes from "./Contact.module.css";
import { MessageCard } from "./MessageCard";
import { ReasonPicker } from "./ReasonPicker";

/** The visitor says why they write and gets a message ready to send from their own email or WhatsApp: no server needed. */
export function Contact({ links }: { links: Links }) {
  const texts = useTexts("contact");
  const { reason, setReason, subject, body, setBody } = useDraft();
  return (
    <Section id="contact" title={texts.title} subtitle={texts.subtitle}>
      <Reveal>
        <div className={classes.layout}>
          <div>
            <ReasonPicker selected={reason} onSelect={setReason} />
            <Text fz={15} c="var(--app-muted)" mt={24} mb={8}>{texts.elsewhere}</Text>
            <SocialLinks links={links} />
          </div>
          <MessageCard message={{ subject, body }} links={links} onBody={setBody} />
        </div>
      </Reveal>
    </Section>
  );
}
