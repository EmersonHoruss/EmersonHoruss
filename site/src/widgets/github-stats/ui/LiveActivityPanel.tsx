import { Anchor, Card, Group, Skeleton, SimpleGrid, Text } from "@mantine/core";
import { LiveBadge, useGithubActivity } from "@/entities/github-activity";
import { StatTiles } from "@/entities/contribution";
import { GITHUB_USER } from "@/shared/config";
import { relativeTime } from "@/shared/lib";
import { TagList } from "@/shared/ui";

/** Real-time public numbers straight from the GitHub API, refreshed every few minutes. */
export function LiveActivityPanel() {
  const state = useGithubActivity(GITHUB_USER);

  return (
    <Card mb={28} data-testid="live-activity">
      <Group justify="space-between" mb={14} gap={8}>
        <Group gap={10}>
          <Text fw={700} fz={17}>Right now on GitHub</Text>
          <LiveBadge />
        </Group>
        <Text fz={13} c="var(--app-muted)">
          {state.status === "success" ? `public data · updated ${relativeTime(state.data.fetchedAt)}` : "public data"}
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
            label="Live public stats"
            tiles={[
              { label: "Public repos", value: state.data.publicRepos },
              { label: "Stars", value: state.data.stars },
              { label: "Followers", value: state.data.followers },
              { label: "Forks", value: state.data.forks },
            ]}
          />
          <Group justify="space-between" mt={14} gap={12}>
            {state.data.lastPush && (
              <Text fz={14} c="var(--app-muted)">
                Last push:{" "}
                <Anchor href={state.data.lastPush.url} target="_blank" rel="noopener noreferrer" fw={600}>
                  {state.data.lastPush.repo}
                </Anchor>{" "}
                · {relativeTime(state.data.lastPush.at)}
              </Text>
            )}
            {state.data.languages.length > 0 && (
              <TagList size="sm" variant="outline" label="Public repos by language"
                items={state.data.languages.slice(0, 5).map((l) => `${l.name} · ${l.repos}`)} />
            )}
          </Group>
        </>
      )}
    </Card>
  );
}
