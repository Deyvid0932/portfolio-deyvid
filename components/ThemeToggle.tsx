"use client";

import { LuSun, LuMoon } from "react-icons/lu";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.toggle("dark");
    root.style.colorScheme = next ? "dark" : "light";
    localStorage.setItem("portfolio-theme-v2", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Cambiar tema"
      className="relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-white text-slate-700 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981] dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#F1F5F9] dark:hover:border-[#10B981]/50 dark:hover:text-[#10B981]"
    >
      <LuSun size={17} className="hidden dark:block" />
      <LuMoon size={17} className="block dark:hidden" />
    </button>
  );
}
