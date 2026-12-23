import { useInterval } from "@mantine/hooks";
import { useEffect, useState } from "react";
import { createSourceContext, useAsync } from "@/shared/lib";
import type { GithubActivitySource } from "../api/githubActivitySource";
import type { GithubActivity } from "./types";

export const [GithubActivitySourceProvider, useGithubActivitySource] =
  createSourceContext<GithubActivitySource>("GithubActivitySource");

/** Live public activity, refreshed every `refreshMs` (default 5 min, well inside the API's rate limit). */
export function useGithubActivity(user: string, refreshMs = 5 * 60_000) {
  const source = useGithubActivitySource();
  const [tick, setTick] = useState(0);
  const interval = useInterval(() => setTick((t) => t + 1), refreshMs);

  useEffect(() => {
    interval.start();
    return interval.stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshMs]);

  return useAsync<GithubActivity>(() => source.getActivity(user), [source, user, tick]);
}
