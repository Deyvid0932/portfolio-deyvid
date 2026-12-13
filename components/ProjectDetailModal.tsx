"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuX,
  LuGithub,
  LuExternalLink,
  LuCheck,
  LuCpu,
  LuLayers,
  LuCircleAlert,
} from "react-icons/lu";
import type { Project } from "@/data/projects";
import Button from "./ui/Button";

type ProjectDetailModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-md dark:bg-[#060A10]/85 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#F1F5F9]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-[#1E293B] sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#10B981]">
                  {project.category}
                </p>
                <h3
                  id="project-detail-title"
                  className="mt-1 text-lg font-bold text-slate-900 dark:text-[#F1F5F9] sm:text-xl"
                >
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8] sm:text-sm">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del proyecto"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-emerald-500/50 hover:text-slate-900 dark:border-[#1E293B] dark:bg-[#060A10] dark:text-[#94A3B8] dark:hover:border-[#10B981]/50 dark:hover:text-[#F1F5F9]"
              >
                <LuX size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
              {project.videoUrl && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-[#1E293B] dark:bg-[#060A10]">
                  <video
                    key={project.slug}
                    src={project.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="max-h-[360px] w-full object-contain"
                  >
                    Tu navegador no soporta la reproducción de video.
                  </video>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#1E293B] dark:bg-[#131C2B]/70">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#10B981]">
                    Problema que resuelve
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#1E293B] dark:bg-[#131C2B]/70">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-[#818CF8]">
                    Resumen técnico
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {project.description}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  <LuLayers size={16} className="text-emerald-600 dark:text-[#10B981]" />
                  Arquitectura del sistema
                </h4>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architecture.map((node) => (
                    <div
                      key={node.layer}
                      className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-[#1E293B] dark:bg-[#060A10]"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-[#10B981]">
                        {node.layer}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {node.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-indigo-700 dark:text-[#818CF8]">
                        {node.tech}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    <LuCpu size={16} className="text-emerald-600 dark:text-[#10B981]" />
                    Funcionalidades implementadas
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-sm"
                      >
                        <LuCheck
                          size={15}
                          className="mt-0.5 shrink-0 text-emerald-600 dark:text-[#10B981]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    <LuCircleAlert
                      size={16}
                      className="text-indigo-600 dark:text-[#818CF8]"
                    />
                    Decisiones y desafíos técnicos
                  </h4>
                  <ul className="space-y-2">
                    {[...project.technicalDecisions, ...project.challenges].map(
                      (item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-[#818CF8]" />
                          <span>{item}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/90 px-5 py-3.5 dark:border-[#1E293B] dark:bg-[#060A10]/90 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                >
                  <LuGithub size={15} />
                  Ver repositorio en GitHub
                </Button>
                {project.demoUrl && (
                  <Button
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                  >
                    <LuExternalLink size={15} />
                    Ver demo
                  </Button>
                )}
              </div>
              <span className="hidden text-xs text-slate-500 dark:text-[#94A3B8] sm:inline">
                Presiona{" "}
                <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-800 dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#F1F5F9]">
                  Esc
                </kbd>{" "}
                para cerrar
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
