export interface Message {
  subject: string;
  body: string;
}

/** Link that opens the visitor's email program with the message already written. */
export const emailUrl = (address: string, { subject, body }: Message): string =>
  `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`;

/** Link that opens a WhatsApp chat with the message already written. `phone`: with its country code. */
export const whatsappUrl = (phone: string, { body }: Message): string =>
  `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(body)}`;
