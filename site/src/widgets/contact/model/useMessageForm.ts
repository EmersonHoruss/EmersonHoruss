import { useState } from "react";
import { useMessageSender } from "@/features/send-message";
import { useDraft } from "./useDraft";

export type FormStatus = "idle" | "sending" | "sent" | "failed" | "badAddress" | "noMessage";

const isAddress = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

/** The message, the address of who writes it and how the sending goes. Any change clears the last result. */
export function useMessageForm(to: string) {
  const sender = useMessageSender();
  const { reason, setReason, subject, body, setBody } = useDraft();
  const [from, setFrom] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  const edit = <T>(change: (value: T) => void) => (value: T) => {
    change(value);
    setStatus("idle");
  };

  async function send() {
    if (status === "sending" || status === "sent") return;
    if (sender.needsFrom && !isAddress(from.trim())) return setStatus("badAddress");
    if (!body.trim()) return setStatus("noMessage");
    setStatus("sending");
    try {
      const result = await sender.send({ from: from.trim(), to, subject, body });
      setStatus(result === "sent" ? "sent" : "idle");
    } catch {
      setStatus("failed");
    }
  }

  return {
    reason, subject, body, from, status, send,
    needsFrom: sender.needsFrom,
    setReason: edit(setReason),
    setBody: edit(setBody),
    setFrom: edit(setFrom),
  };
}

export type MessageForm = ReturnType<typeof useMessageForm>;
