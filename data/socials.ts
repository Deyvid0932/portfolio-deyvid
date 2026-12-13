import { LuGithub, LuLinkedin } from "react-icons/lu";
import type { IconType } from "react-icons";
import { siteConfig } from "./site";

export type SocialLink = {
  id: "linkedin" | "github";
  label: string;
  href: string;
  icon: IconType;
  handle: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: LuLinkedin,
    handle: "/in/deyvid-jair-chupillon-silva",
  },
  {
    id: "github",
    label: "GitHub",
    href: siteConfig.github,
    icon: LuGithub,
    handle: "@Deyvid0932",
  },
];
