import { createSourceContext, useAsync } from "@/shared/lib";
import type { ProfileSource } from "../api/profileSource";
import type { Profile } from "./types";

export const [ProfileSourceProvider, useProfileSource] = createSourceContext<ProfileSource>("ProfileSource");

export function useProfile() {
  const source = useProfileSource();
  return useAsync<Profile>(() => source.getProfile(), [source]);
}
