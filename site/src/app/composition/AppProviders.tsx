import { MantineProvider } from "@mantine/core";
import type { ReactNode } from "react";
import { GithubActivitySourceProvider, RestGithubActivitySource, type GithubActivitySource } from "@/entities/github-activity";
import { JsonProfileSource, ProfileSourceProvider, type ProfileSource } from "@/entities/profile";
import { JsonStatsSource, StatsSourceProvider, type StatsSource } from "@/entities/contribution";
import { EmailProgramSender, MessageSenderProvider, Web3FormsSender, type MessageSender } from "@/features/send-message";
import { WEB3FORMS_KEY } from "@/shared/config";
import { LanguageProvider, LocalLanguageStore, type LanguageStore } from "@/shared/i18n";
import { theme } from "../styles/theme";

export interface AppSources {
  profile: ProfileSource;
  stats: StatsSource;
  activity: GithubActivitySource;
  language: LanguageStore;
  messages: MessageSender;
}

/** Composition root: the only place that picks concrete data sources. */
export const defaultSources = (): AppSources => ({
  profile: new JsonProfileSource(),
  stats: new JsonStatsSource(),
  activity: new RestGithubActivitySource(),
  language: new LocalLanguageStore(),
  messages: WEB3FORMS_KEY ? new Web3FormsSender(WEB3FORMS_KEY) : new EmailProgramSender(),
});

export function AppProviders({ children, sources = defaultSources() }: { children: ReactNode; sources?: AppSources }) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <LanguageProvider store={sources.language}>
        <ProfileSourceProvider source={sources.profile}>
          <StatsSourceProvider source={sources.stats}>
            <GithubActivitySourceProvider source={sources.activity}>
              <MessageSenderProvider source={sources.messages}>{children}</MessageSenderProvider>
            </GithubActivitySourceProvider>
          </StatsSourceProvider>
        </ProfileSourceProvider>
      </LanguageProvider>
    </MantineProvider>
  );
}
