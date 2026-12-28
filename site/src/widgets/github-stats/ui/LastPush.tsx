import { Anchor, Text } from "@mantine/core";
import { useGithubActivity } from "@/entities/github-activity";
import { GITHUB_USER } from "@/shared/config";
import { useFormat, useTexts } from "@/shared/i18n";

/** Latest push to a public repository, live from GitHub. Hidden when GitHub is unreachable. */
export function LastPush() {
  const texts = useTexts("stats");
  const format = useFormat();
  const state = useGithubActivity(GITHUB_USER);
  if (state.status === "loading") return <Text fz={14} mb={20} aria-hidden>&nbsp;</Text>; // keeps the space, so nothing jumps
  const push = state.status === "success" ? state.data.lastPush : null;
  if (!push) return null;
  return (
    <Text fz={14} mb={20} c="var(--app-muted)" data-testid="last-push">
      {texts.lastPush}{" "}
      <Anchor href={push.url} target="_blank" rel="noopener noreferrer" fw={600}>{push.repo}</Anchor>{" "}
      · {format.relativeTime(push.at)}
    </Text>
  );
}
