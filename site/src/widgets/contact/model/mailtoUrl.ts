interface Email {
  to: string;
  subject: string;
  body: string;
}

/** Link that opens the visitor's email program with the message already written. */
export const mailtoUrl = ({ to, subject, body }: Email): string =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`;
