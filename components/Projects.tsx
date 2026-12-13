"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  LuGithub,
  LuExternalLink,
  LuArrowUpRight,
  LuPlay,
  LuClock,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import { projects, type Project } from "@/data/projects";
import Container from "./ui/Container";
import SectionHeader from "./ui/SectionHeader";
import Badge from "./ui/Badge";
import Button from "./ui/Button";
import SpotlightCard from "./ui/SpotlightCard";

const ProjectDetailModal = dynamic(() => import("./ProjectDetailModal"), {
  ssr: false,
});

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(projects.length > 1);

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 4);

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const cardStep = firstCard.offsetWidth + 24;
      const index = Math.round(scrollLeft / cardStep);
      setActiveIndex(Math.min(Math.max(index, 0), projects.length - 1));
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const scrollToIndex = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({
        left: target.offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="proyectos" className="py-14 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Proyectos"
          title="Soluciones construidas"
          description="Haz clic en cualquier proyecto para ver su video demo, arquitectura y decisiones técnicas."
          className="mb-6 sm:mb-8"
        />

        {/* Controles del carrusel */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Indicadores de proyectos"
          >
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                role="tab"
                onClick={() => scrollToIndex(index)}
                aria-label={`Ir al proyecto ${index + 1}: ${project.title}`}
                aria-selected={activeIndex === index}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-7 bg-gradient-to-r from-[#10B981] to-[#818CF8]"
                    : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-[#1E293B] dark:hover:bg-slate-600"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              disabled={!canScrollPrev}
              aria-label="Proyecto anterior"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981] disabled:cursor-not-allowed disabled:opacity-35 dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#F1F5F9]"
            >
              <LuChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              disabled={!canScrollNext}
              aria-label="Siguiente proyecto"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981] disabled:cursor-not-allowed disabled:opacity-35 dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#F1F5F9]"
            >
              <LuChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carrusel horizontal de 4 proyectos */}
        <div
          ref={carouselRef}
          onScroll={updateScrollState}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex w-full shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <SpotlightCard
                spotlightColor={
                  idx % 2 === 0 ? "rgba(16, 185, 129, 0.15)" : "rgba(129, 140, 248, 0.15)"
                }
                className="flex w-full flex-col"
              >
                <div className="flex h-full flex-col">
                  {/* Portada + Play */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Ver detalle y video de ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="group relative aspect-video cursor-pointer overflow-hidden border-b border-slate-200/80 bg-[#060A10] dark:border-[#1E293B]"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={idx < 2}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#060A10]/25 transition-colors duration-300 group-hover:bg-[#060A10]/10" />
                    {project.videoDuration && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#060A10]/80 px-2 py-0.5 text-[11px] font-medium text-[#F1F5F9] backdrop-blur-sm">
                        <LuClock size={12} />
                        {project.videoDuration}
                      </span>
                    )}
                    {project.videoUrl && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.span
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981] text-[#060A10] shadow-lg shadow-[#10B981]/35"
                        >
                          <span className="absolute inset-0 rounded-full bg-[#10B981] opacity-0 transition-opacity duration-300 group-hover:animate-ping group-hover:opacity-35" />
                          <LuPlay size={18} className="ml-0.5 fill-current" />
                        </motion.span>
                      </div>
                    )}
                  </div>

                  {/* Contenido compacto */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                        {project.category}
                      </span>
                      <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-[#F1F5F9]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-sm">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-[#1E293B]">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        Ver detalle
                        <LuArrowUpRight size={14} />
                      </Button>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Código en GitHub de ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981] dark:border-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]"
                        >
                          <LuGithub size={14} />
                          Código
                        </a>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Demo de ${project.title}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981] hover:underline"
                          >
                            Demo
                            <LuExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </Container>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
