import { createSourceContext } from "@/shared/lib";
import type { MessageSender } from "../api/messageSender";

export const [MessageSenderProvider, useMessageSender] = createSourceContext<MessageSender>("MessageSender");
