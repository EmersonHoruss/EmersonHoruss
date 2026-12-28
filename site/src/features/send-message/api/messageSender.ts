export interface Message {
  /** Address of the visitor, to reply to. */
  from: string;
  to: string;
  subject: string;
  body: string;
}

/** A way to get a message to the owner of the site. UI depends on this, not on a service. */
export interface MessageSender {
  /** Whether the site must ask the visitor for their address. */
  readonly needsFrom: boolean;
  /** "sent": delivered. "handedOver": the visitor finishes it in another program. Rejects when it could not be sent. */
  send(message: Message): Promise<"sent" | "handedOver">;
}
