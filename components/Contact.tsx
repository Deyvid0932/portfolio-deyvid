"use client";

import { motion } from "framer-motion";
import { LuArrowUpRight, LuMail } from "react-icons/lu";
import { siteConfig } from "@/data/site";
import { socialLinks } from "@/data/socials";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import Button from "./ui/Button";
import SpotlightCard from "./ui/SpotlightCard";

export default function Contact() {
  return (
    <section id="contacto" className="relative py-14 sm:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Contacto"
          title="Conversemos"
          description="Abierto a oportunidades Junior Full Stack, Backend o IA (remoto o presencial)."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl"
        >
          <SpotlightCard className="p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-[#1E293B] sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                  Correo directo (Gmail)
                </p>
                <a
                  href={siteConfig.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-base font-semibold text-slate-900 transition-colors hover:text-[#10B981] dark:text-[#F1F5F9] sm:text-lg"
                >
                  {siteConfig.email}
                </a>
              </div>
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  href={siteConfig.gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <LuMail size={16} />
                  Enviar correo
                </Button>
              </motion.div>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label}: ${social.handle}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-colors hover:border-[#10B981]/50 hover:bg-white dark:border-[#1E293B] dark:bg-[#131C2B] dark:hover:bg-[#182336]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors group-hover:border-[#10B981]/40 group-hover:text-[#10B981] dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#F1F5F9]">
                      <social.icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {social.label}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-[#94A3B8]">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <LuArrowUpRight
                    size={16}
                    className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]"
                  />
                </motion.a>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </Container>
    </section>
  );
}
