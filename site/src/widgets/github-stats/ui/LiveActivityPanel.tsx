import { Anchor, Card, Group, Skeleton, SimpleGrid, Text } from "@mantine/core";
import { LiveBadge, useGithubActivity } from "@/entities/github-activity";
import { StatTiles, type Stats } from "@/entities/contribution";
import { GITHUB_USER } from "@/shared/config";
import { relativeTime } from "@/shared/lib";

interface LiveActivityPanelProps {
  /** Daily totals. The browser cannot see private repositories, so repos and stars come from here when available. */
  overall?: Stats["overall"];
  /** True while the daily totals load, so the numbers do not jump once they arrive. */
  pending?: boolean;
}

/** Followers, forks and last push straight from the GitHub API; repos and stars include private ones. */
export function LiveActivityPanel({ overall, pending = false }: LiveActivityPanelProps) {
  const activity = useGithubActivity(GITHUB_USER);
  const state = pending && activity.status === "success" ? ({ status: "loading" } as const) : activity;
  const privateRepos = overall?.privateRepos ?? 0;

  return (
    <Card mb={28} data-testid="live-activity">
      <Group justify="space-between" mb={14} gap={8}>
        <Group gap={10}>
          <Text fw={700} fz={17}>Right now on GitHub</Text>
          <LiveBadge />
        </Group>
        <Text fz={13} c="var(--app-muted)">
          {privateRepos > 0 ? "public and private repos" : "public data"}
        </Text>
      </Group>

      {state.status === "loading" && (
        <SimpleGrid cols={{ base: 2, sm: 4 }} spacing={10}>
          {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} h={92} radius="md" />)}
        </SimpleGrid>
      )}

      {state.status === "error" && (
        <Text c="var(--app-muted)">
          GitHub's API is not reachable right now (it allows 60 requests per hour per visitor). The daily stats below are still up to date.
        </Text>
      )}

      {state.status === "success" && (
        <>
          <StatTiles
            label="Current GitHub stats"
            tiles={[
              overall && privateRepos > 0
                ? { label: "Repositories", value: overall.repos, hint: `${overall.repos - privateRepos} public · ${privateRepos} private` }
                : { label: "Public repos", value: state.data.publicRepos },
              { label: "Stars", value: overall?.stars ?? state.data.stars },
              { label: "Followers", value: state.data.followers },
              { label: "Forks", value: state.data.forks },
            ]}
          />
          {state.data.lastPush && (
            <Text fz={14} mt={14} c="var(--app-muted)">
              Last push:{" "}
              <Anchor href={state.data.lastPush.url} target="_blank" rel="noopener noreferrer" fw={600}>
                {state.data.lastPush.repo}
              </Anchor>{" "}
              · {relativeTime(state.data.lastPush.at)}
            </Text>
          )}
        </>
      )}
    </Card>
  );
}
