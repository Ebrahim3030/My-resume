"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ProjectsSection() {
  const { cv, locale } = useLanguage();
  const isArabic = locale === "ar";

  return (
    <section
      id="projects-section"
      className="mx-auto max-w-[1100px] px-6 pb-24"
    >
      <ScrollReveal direction="up">
        <h2
          className={`font-display m-0 mb-8 text-3xl font-bold text-[#F4F4F5] sm:text-[40px] ${
            isArabic ? "tracking-normal" : "tracking-[-0.01em]"
          }`}
        >
          {cv.projectsSection.heading}
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {cv.projects.map((project) => {
          const isExternalLive = project.liveDemoUrl.startsWith("http");

          return (
            <ScrollReveal key={project.id} direction={project.side}>
              <article className="box-border flex h-full flex-col rounded-[20px] border border-[#27272A] bg-[#121216] p-5">
                <a
                  href={project.liveDemoUrl}
                  target={isExternalLive ? "_blank" : undefined}
                  rel={isExternalLive ? "noopener noreferrer" : undefined}
                  aria-label={project.title}
                  className="group relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B]"
                >
                  <Image
                    src={project.thumbnail}
                    alt={project.previewLabel}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </a>

                <h3 className="m-0 mb-1 mt-4 text-[20px] font-medium text-[#F4F4F5]">
                  {project.title}
                </h3>
                <p className="m-0 mb-3 flex-1 text-[15px] text-[#D4D4D8]">
                  {project.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#1E1B4B] px-2.5 py-0.5 text-xs text-[#C7D2FE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.liveDemoUrl}
                    target={isExternalLive ? "_blank" : undefined}
                    rel={isExternalLive ? "noopener noreferrer" : undefined}
                    className="interactive-btn inline-flex min-h-[44px] items-center rounded-[10px] bg-[#22D3EE] px-5 text-sm font-medium text-[#09090B] no-underline hover:bg-[#67E8F9] hover:text-[#09090B]"
                  >
                    {cv.projectsSection.liveDemoLabel}
                  </a>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
