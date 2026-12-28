// Shape of public/data/profile.<language>.json (written by scripts/generate.mjs).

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

export interface Fact {
  title: string;
  detail: string;
  /** IANA zone of the place, e.g. "America/Lima". */
  timeZone?: string;
}

export interface AboutContent {
  statement: string;
  /** Words of the statement drawn in the accent color. */
  highlight: string;
  paragraphs: string[];
  facts: Fact[];
}

export type ProgressState = "done" | "in progress";

export interface ArchitecturePart {
  title: string;
  tech: string[];
  note: string;
  /** Label of the arrow to the next part. */
  next?: string;
  /** The part that holds the core of the system. */
  main?: boolean;
}

export interface Project {
  id: string;
  status: string;
  name: string;
  kind: string;
  description: string;
  chips: string[];
  /** Path relative to the site root, e.g. "assets/projects/codead.jpg". */
  photo: string;
  /** Parts of the system, in order. Without it, the project has no architecture button. */
  architecture?: ArchitecturePart[];
  progress?: [label: string, state: ProgressState][];
  link?: string;
  links?: [label: string, url: string][];
  /** GitHub URLs from `links` that need permission to open (checked every time the data is generated). */
  privateLinks?: string[];
}

export interface Job {
  role: string;
  company: string;
  /** Name on the career map, when the company is too long for it. */
  shortName?: string;
  type?: string;
  dates: string;
  /** "YYYY-MM", or "YYYY" when the months are not known. */
  start: string;
  /** Same format as `start`. Without it, the job runs until today. */
  end?: string;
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
  /** Words of the note in bold. */
  highlight?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  /** "Certification", "Course" or "Test", in the language of the profile. */
  kind: string;
  /** Short facts from the certificate: date, hours, grade… */
  facts?: string[];
  /** Path relative to the site root, e.g. "assets/certificates/azure-fundamentals.jpg". */
  image?: string;
  /** Name of a technology icon, shown when there is no image. */
  icon?: string;
  /** Page where the certificate can be verified. */
  url?: string;
}

export interface Profile {
  name: string;
  fullName: string;
  location: string;
  phrases: string[];
  about: AboutContent;
  hero: HeroContent;
  links: Links;
  cv: string;
  skills: [group: string, items: string[]][];
  interests: string[];
  projects: Project[];
  experience: Job[];
  education: School[];
  certifications: Certification[];
}
