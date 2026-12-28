import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { FaAws, FaJava } from "react-icons/fa6";
import { GrOracle } from "react-icons/gr";
import {
  SiAngular, SiCapacitor, SiClaude, SiDocker, SiDotnet, SiFirebase, SiGit, SiGithubactions, SiGraphql, SiJsonwebtokens,
  SiLinux, SiMantine, SiMongodb, SiMui, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiPwa, SiPython, SiRailway,
  SiReact, SiSocketdotio, SiSpringboot, SiTailwindcss, SiTurborepo, SiTypescript, SiVite, SiVuedotjs,
} from "react-icons/si";
import {
  TbApi, TbBinaryTree, TbBrain, TbBrandCSharp, TbBrandOpenai, TbCode, TbEye, TbPlugConnected, TbRobot, TbSettingsAutomation,
  TbSitemap, TbTimelineEvent,
} from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import { LOCALES } from "../i18n";

export interface TechIcon {
  icon: IconType;
  color?: string;
}

const ACCENT = "var(--app-accent)";

const TECH_ICONS: Record<string, TechIcon> = {
  "react": { icon: SiReact, color: "light-dark(#087ea4, #61dafb)" },
  "react 19": { icon: SiReact, color: "light-dark(#087ea4, #61dafb)" },
  "angular": { icon: SiAngular, color: "#dd0031" },
  "vue": { icon: SiVuedotjs, color: "#3aa876" },
  "next.js": { icon: SiNextdotjs },
  "typescript": { icon: SiTypescript, color: "#3178c6" },
  "tailwind": { icon: SiTailwindcss, color: "#06a4c4" },
  "mui": { icon: SiMui, color: "#007fff" },
  "mantine": { icon: SiMantine, color: "#339af0" },
  "vite": { icon: SiVite, color: "light-dark(#646cff, #9499ff)" },
  "pwa": { icon: SiPwa, color: "light-dark(#5a0fc8, #a78bfa)" },
  "capacitor": { icon: SiCapacitor, color: "#119eff" },
  "nestjs": { icon: SiNestjs, color: "#e0234e" },
  "node.js": { icon: SiNodedotjs, color: "#4f9a41" },
  "c#": { icon: TbBrandCSharp, color: "light-dark(#68217a, #b57edc)" },
  ".net": { icon: SiDotnet, color: "light-dark(#512bd4, #9d86f0)" },
  "java": { icon: FaJava, color: "#e76f00" },
  "spring boot": { icon: SiSpringboot, color: "#5fa134" },
  "rest": { icon: TbApi, color: ACCENT },
  "graphql": { icon: SiGraphql, color: "#e10098" },
  "websocket": { icon: TbPlugConnected, color: ACCENT },
  "websockets": { icon: TbPlugConnected, color: ACCENT },
  "socket.io": { icon: SiSocketdotio },
  "mysql": { icon: SiMysql, color: "light-dark(#00618a, #4fa3c7)" },
  "postgresql": { icon: SiPostgresql, color: "light-dark(#336791, #6ba3d6)" },
  "sql server": { icon: DiMsqlServer, color: "light-dark(#b3201c, #ef5a55)" },
  "mongodb": { icon: SiMongodb, color: "#47a248" },
  "prisma": { icon: SiPrisma, color: "light-dark(#2d3748, #c3cbe0)" },
  "aws": { icon: FaAws, color: "light-dark(#c96f00, #ff9900)" },
  "azure": { icon: VscAzure, color: "#0a84d8" },
  "oracle": { icon: GrOracle, color: "light-dark(#c74634, #f0705c)" },
  "full stack": { icon: TbCode, color: ACCENT },
  "firebase": { icon: SiFirebase, color: "light-dark(#dd2c00, #ffca28)" },
  "docker": { icon: SiDocker, color: "#2496ed" },
  "openai api": { icon: TbBrandOpenai },
  "computer vision": { icon: TbEye, color: ACCENT },
  "python": { icon: SiPython, color: "light-dark(#3776ab, #5c9fd6)" },
  "claude code": { icon: SiClaude, color: "#d97757" },
  "github actions": { icon: SiGithubactions, color: "#2088ff" },
  "git": { icon: SiGit, color: "#f05032" },
  "linux": { icon: SiLinux },
  "antlr4": { icon: TbBinaryTree, color: ACCENT },
  "monaco editor": { icon: TbCode, color: ACCENT },
  "turborepo": { icon: SiTurborepo, color: "#ef4444" },
  "jwt": { icon: SiJsonwebtokens },
  "railway": { icon: SiRailway },
  "ai agents": { icon: TbRobot, color: ACCENT },
  "llms": { icon: TbBrain, color: ACCENT },
  "automation": { icon: TbSettingsAutomation, color: ACCENT },
  "event sourcing": { icon: TbTimelineEvent, color: ACCENT },
  "event modeling": { icon: TbSitemap, color: ACCENT },
};

/** Names of the technologies in the other languages -> their name here. */
const ALIASES: Record<string, string> = Object.assign({}, ...Object.values(LOCALES).map((l) => l.technologies));

export function techIcon(name: string): TechIcon | undefined {
  const key = name.toLowerCase();
  return TECH_ICONS[ALIASES[key] ?? key];
}
