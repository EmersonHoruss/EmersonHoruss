import { BASE_URL } from "@/shared/config";
import type { Language } from "@/shared/i18n";
import { fetchJson } from "@/shared/lib";
import type { Profile } from "../model/types";

/** Where profile content comes from. UI depends on this, not on fetch or file paths. */
export interface ProfileSource {
  getProfile(language: Language): Promise<Profile>;
}

/** Reads public/data/profile.<language>.json, written by scripts/generate.mjs. */
export class JsonProfileSource implements ProfileSource {
  constructor(private readonly baseUrl: string = BASE_URL) {}

  getProfile(language: Language): Promise<Profile> {
    return fetchJson<Profile>(`${this.baseUrl}data/profile.${language}.json`, { cache: "no-cache" });
  }
}
