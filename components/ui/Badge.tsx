import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "outline" | "accent";
};

const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:
    "border-slate-200 bg-slate-100 text-slate-700 dark:border-[#1E293B] dark:bg-[#131C2B] dark:text-[#94A3B8]",
  outline:
    "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-[#10B981]/30 dark:bg-[#10B981]/10 dark:text-[#10B981]",
  accent:
    "border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-[#818CF8]/30 dark:bg-[#818CF8]/10 dark:text-[#818CF8]",
};

export default function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
