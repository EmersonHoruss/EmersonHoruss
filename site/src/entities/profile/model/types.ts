// Shape of public/data/profile.json (written by scripts/generate.mjs).

export interface Links {
  github: string;
  linkedin: string;
  youtube: string;
  email: string;
  phone: string;
}

export type LayerId = "ai" | "interface" | "api" | "data" | "cloud";

export interface HeroLayer {
  id: LayerId;
  name: string;
  detail: string;
  purpose: string;
}

export interface AiStep {
  when: string;
  title: string;
  detail: string;
  next?: boolean;
}

export interface HeroContent {
  role: string;
  title: string[];
  layers: HeroLayer[];
  stackCaption: string;
  aiJourney: AiStep[];
}

export type ProgressState = "done" | "in progress";

export interface Project {
  id: string;
  status: string;
  name: string;
  kind: string;
  description: string;
  chips: string[];
  /** Path relative to the site root, e.g. "assets/projects/codead.jpg". */
  photo: string;
  progress?: [label: string, state: ProgressState][];
  link?: string;
  links?: [label: string, url: string][];
}

export interface Job {
  role: string;
  company: string;
  type?: string;
  dates: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface School {
  title: string;
  school: string;
  dates: string;
  current?: boolean;
  note: string;
}

export interface Profile {
  name: string;
  fullName: string;
  location: string;
  phrases: string[];
  about: string[];
  hero: HeroContent;
  links: Links;
  cv: string;
  skills: [group: string, items: string[]][];
  interests: string[];
  projects: Project[];
  experience: Job[];
  education: School[];
  certifications: string[];
}
