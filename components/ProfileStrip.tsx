"use client";

import { motion } from "framer-motion";
import { LuGraduationCap, LuBriefcase } from "react-icons/lu";
import { siteConfig } from "@/data/site";
import Container from "./ui/Container";
import SpotlightCard from "./ui/SpotlightCard";

export default function ProfileStrip() {
  const { institution, career, status, cycle } = siteConfig.education;

  return (
    <section aria-label="Formación y experiencia práctica" className="pb-8 sm:pb-12">
      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard
              spotlightColor="rgba(16, 185, 129, 0.14)"
              className="h-full p-5"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                  <LuGraduationCap size={20} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-[#F1F5F9]">
                      {institution}
                    </h2>
                    <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-[#10B981]">
                      {cycle} · {status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    Estudiante de{" "}
                    <strong className="font-medium text-slate-800 dark:text-[#F1F5F9]">
                      {career}
                    </strong>{" "}
                    con foco en desarrollo backend, APIs REST y arquitectura de software.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard
              spotlightColor="rgba(129, 140, 248, 0.15)"
              className="h-full p-5"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#818CF8]/30 bg-[#818CF8]/10 text-[#818CF8]">
                  <LuBriefcase size={19} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-[#F1F5F9]">
                      Experiencia práctica
                    </h2>
                    <span className="rounded-full border border-[#818CF8]/30 bg-[#818CF8]/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:text-[#818CF8]">
                      Freelance & Propios
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    Desarrollo independiente de aplicaciones Full Stack, servicios
                    backend, persistencia offline-first e integración práctica de IA.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
