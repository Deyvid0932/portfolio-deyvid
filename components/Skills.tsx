"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./ui/SpotlightCard";
import { cn } from "@/lib/utils";

export default function Skills() {
  return (
    <section id="habilidades" className="py-14 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Habilidades"
          title="Stack tecnológico"
          description="Tecnologías y herramientas aplicadas en mis proyectos Full Stack, backend e IA."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <SpotlightCard
                spotlightColor={
                  category.id === "backend" || category.id === "ai"
                    ? "rgba(129, 140, 248, 0.15)"
                    : "rgba(16, 185, 129, 0.15)"
                }
                className="flex w-full flex-col p-5"
              >
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
                      category.accent,
                    )}
                  >
                    {category.title}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                    {category.skills.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {category.skills.map((skill) => {
                    const isMonochromeBrand =
                      skill.name === "GitHub" || skill.name === "Vercel";

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 22,
                        }}
                        className="group/chip flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 transition-colors hover:border-[#10B981]/50 hover:bg-white dark:border-[#1E293B] dark:bg-[#131C2B] dark:hover:border-[#10B981]/45 dark:hover:bg-[#182336]"
                      >
                        <skill.icon
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-200 group-hover/chip:scale-110",
                            isMonochromeBrand ? "text-slate-900 dark:text-[#F1F5F9]" : "",
                          )}
                          style={
                            isMonochromeBrand ? undefined : { color: skill.iconColor }
                          }
                        />
                        <span className="truncate text-xs font-medium text-slate-800 dark:text-[#F1F5F9]">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
