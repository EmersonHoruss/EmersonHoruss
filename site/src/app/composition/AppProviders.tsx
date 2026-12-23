import { MantineProvider } from "@mantine/core";
import type { ReactNode } from "react";
import { GithubActivitySourceProvider, RestGithubActivitySource, type GithubActivitySource } from "@/entities/github-activity";
import { JsonProfileSource, ProfileSourceProvider, type ProfileSource } from "@/entities/profile";
import { JsonStatsSource, StatsSourceProvider, type StatsSource } from "@/entities/contribution";
import { theme } from "../styles/theme";

export interface AppSources {
  profile: ProfileSource;
  stats: StatsSource;
  activity: GithubActivitySource;
}

/** Composition root: the only place that picks concrete data sources. */
export const defaultSources = (): AppSources => ({
  profile: new JsonProfileSource(),
  stats: new JsonStatsSource(),
  activity: new RestGithubActivitySource(),
});

export function AppProviders({ children, sources = defaultSources() }: { children: ReactNode; sources?: AppSources }) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <ProfileSourceProvider source={sources.profile}>
        <StatsSourceProvider source={sources.stats}>
          <GithubActivitySourceProvider source={sources.activity}>{children}</GithubActivitySourceProvider>
        </StatsSourceProvider>
      </ProfileSourceProvider>
    </MantineProvider>
  );
}
