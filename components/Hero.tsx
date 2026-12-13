"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  LuArrowRight,
  LuFileText,
  LuGithub,
  LuLinkedin,
  LuMapPin,
  LuSparkles,
  LuTerminal,
} from "react-icons/lu";
import { siteConfig } from "@/data/site";
import Container from "./ui/Container";
import Button from "./ui/Button";

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const orbY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative flex min-h-[82vh] items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Subtle Obsidian & Emerald ambient glows & grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          style={{ y: orbY }}
          className="absolute -top-24 left-1/4 h-[440px] w-[440px] rounded-full bg-[#10B981]/12 blur-3xl"
        />
        <motion.div
          style={{ y: orbY }}
          className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-[#818CF8]/12 blur-3xl"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_35%,#000_65%,transparent_100%)]" />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div variants={heroContainer} initial="hidden" animate="visible">
            <motion.div
              variants={heroItem}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-[#34D399]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              {siteConfig.availability}
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] sm:text-5xl lg:text-6xl"
            >
              Hola, soy <span className="text-gradient">{siteConfig.name}</span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-3 text-lg font-semibold text-emerald-700 dark:text-[#10B981] sm:text-xl"
            >
              {siteConfig.role}
            </motion.p>

            <motion.p
              variants={heroItem}
              className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-lg"
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button href="#proyectos" className="w-full sm:w-auto">
                  Ver proyectos
                  <LuArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Button>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button
                  href={siteConfig.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <LuFileText size={16} />
                  Ver CV
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-[#94A3B8]"
            >
              <span className="inline-flex items-center gap-1.5">
                <LuMapPin size={16} className="text-[#10B981]" />
                {siteConfig.location} · UTP (4.º ciclo)
              </span>
              <span className="h-4 w-px bg-slate-300 dark:bg-[#1E293B]" />
              <div className="flex items-center gap-4">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub de Deyvid"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#10B981]"
                >
                  <LuGithub size={17} />
                  GitHub
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Deyvid"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#10B981]"
                >
                  <LuLinkedin size={17} />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto hidden lg:block"
          >
            <motion.div
              aria-hidden
              animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.98, 1.03, 0.98] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#10B981]/25 via-[#818CF8]/20 to-transparent blur-2xl"
            />

            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="tech-panel relative p-3.5 shadow-2xl shadow-[#060A10]/60"
            >
              <div className="relative h-72 w-72 overflow-hidden rounded-xl border border-[#1E293B] bg-[#060A10]">
                <Image
                  src="/avatar.png"
                  alt={siteConfig.fullName}
                  fill
                  sizes="288px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                  priority
                />
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50 px-3.5 py-2.5 dark:border-[#1E293B] dark:bg-[#131C2B]">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    {siteConfig.fullName}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
                    Full Stack · Backend · IA
                  </p>
                </div>
                <span className="rounded-md border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 text-[11px] font-semibold text-[#10B981]">
                  Junior
                </span>
              </div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white/95 px-3 py-2 text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md dark:border-[#818CF8]/40 dark:bg-[#0D1420]/95 dark:text-[#F1F5F9]"
              >
                <LuSparkles size={14} className="text-indigo-600 dark:text-[#818CF8]" />
                <span>LLM · RAG · MCP</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute -bottom-4 -left-4 flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white/95 px-3 py-2 text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md dark:border-[#10B981]/40 dark:bg-[#0D1420]/95 dark:text-[#F1F5F9]"
              >
                <LuTerminal size={14} className="text-emerald-600 dark:text-[#10B981]" />
                <span>Java · Python · TS</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
