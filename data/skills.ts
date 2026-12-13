import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiAngular,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiSpringboot,
  SiFastapi,
  SiMysql,
  SiPostgresql,
  SiSqlite,
  SiSupabase,
  SiGit,
  SiGithub,
  SiDocker,
  SiVercel,
} from "react-icons/si";
import { TbApi, TbBrain, TbPlugConnected, TbDatabaseSearch } from "react-icons/tb";

export type Skill = {
  name: string;
  icon: IconType;
  iconColor: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  accent: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Lenguajes",
    accent: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
    skills: [
      { name: "Java", icon: FaJava, iconColor: "#F89820" },
      { name: "Python", icon: SiPython, iconColor: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, iconColor: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, iconColor: "#3178C6" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    accent: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
    skills: [
      { name: "React", icon: SiReact, iconColor: "#61DAFB" },
      { name: "Angular", icon: SiAngular, iconColor: "#DD0031" },
      { name: "HTML", icon: SiHtml5, iconColor: "#E34F26" },
      { name: "CSS", icon: SiCss, iconColor: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, iconColor: "#38BDF8" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    accent: "text-[#818CF8] border-[#818CF8]/30 bg-[#818CF8]/10",
    skills: [
      { name: "Spring Boot", icon: SiSpringboot, iconColor: "#6DB33F" },
      { name: "FastAPI", icon: SiFastapi, iconColor: "#009688" },
      { name: "APIs REST", icon: TbApi, iconColor: "#10B981" },
    ],
  },
  {
    id: "databases",
    title: "Bases de datos",
    accent: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
    skills: [
      { name: "MySQL", icon: SiMysql, iconColor: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, iconColor: "#4169E1" },
      { name: "SQLite", icon: SiSqlite, iconColor: "#38BDF8" },
      { name: "Supabase", icon: SiSupabase, iconColor: "#3ECF8E" },
    ],
  },
  {
    id: "ai",
    title: "Inteligencia artificial",
    accent: "text-[#818CF8] border-[#818CF8]/30 bg-[#818CF8]/10",
    skills: [
      { name: "LLM", icon: TbBrain, iconColor: "#818CF8" },
      { name: "RAG", icon: TbDatabaseSearch, iconColor: "#10B981" },
      { name: "MCP", icon: TbPlugConnected, iconColor: "#818CF8" },
    ],
  },
  {
    id: "tools",
    title: "Herramientas",
    accent: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
    skills: [
      { name: "Git", icon: SiGit, iconColor: "#F05032" },
      { name: "GitHub", icon: SiGithub, iconColor: "#F1F5F9" },
      { name: "Docker", icon: SiDocker, iconColor: "#2496ED" },
      { name: "Vercel", icon: SiVercel, iconColor: "#F1F5F9" },
    ],
  },
];
