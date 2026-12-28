import { useEffect, useState } from "react";
import { useLanguage } from "@/shared/i18n";
import { createSourceContext, useAsync, type AsyncState } from "@/shared/lib";
import type { ProfileSource } from "../api/profileSource";
import type { Profile } from "./types";

export const [ProfileSourceProvider, useProfileSource] = createSourceContext<ProfileSource>("ProfileSource");

/** The profile in the current language. After a change of language, the previous one stays until the new one arrives. */
export function useProfile(): AsyncState<Profile> {
  const source = useProfileSource();
  const { language } = useLanguage();
  const state = useAsync<Profile>(() => source.getProfile(language), [source, language]);
  const [latest, setLatest] = useState<AsyncState<Profile>>(state);
  useEffect(() => {
    if (state.status === "success") setLatest(state);
  }, [state]);
  return state.status !== "success" && latest.status === "success" ? latest : state;
}
