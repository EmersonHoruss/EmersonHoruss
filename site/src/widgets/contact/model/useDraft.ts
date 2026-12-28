import { useState } from "react";
import { useTexts } from "@/shared/i18n";
import { REASONS, type Reason } from "./reasons";

/** The message of the chosen reason. What the visitor writes is kept when they look at another reason. */
export function useDraft() {
  const texts = useTexts("contact").reasons;
  const [reason, setReason] = useState<Reason>(REASONS[0]);
  const [written, setWritten] = useState<Partial<Record<Reason, string>>>({});
  return {
    reason,
    setReason,
    subject: texts[reason].subject,
    body: written[reason] ?? texts[reason].body,
    setBody: (body: string) => setWritten((all) => ({ ...all, [reason]: body })),
  };
}
