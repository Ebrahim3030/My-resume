"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ScrollReveal } from "@/components/ScrollReveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const fill = fillRef.current;
    if (!section || !fill) return;

    if (prefersReducedMotion) {
      fill.style.height = "100%";
      return;
    }

    const computeTarget = (): number => {
      const vh = window.innerHeight || 800;
      const rect = section.getBoundingClientRect();
      if (rect.height <= 0) return 0;
      return clamp01((vh * 0.65 - rect.top) / rect.height);
    };

    let current = computeTarget();
    let target = current;
    let rafId = 0;

    fill.style.height = `${(current * 100).toFixed(2)}%`;

    const step = () => {
      rafId = 0;
      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
        fill.style.height = `${(current * 100).toFixed(2)}%`;
        return;
      }
      current += diff * 0.18;
      fill.style.height = `${(current * 100).toFixed(2)}%`;
      rafId = requestAnimationFrame(step);
    };

    const scheduleUpdate = () => {
      target = computeTarget();
      if (!rafId) {
        rafId = requestAnimationFrame(step);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion]);

  const { cv, locale } = useLanguage();
  const { timeline, about, experience, languagesAndInterests, education } = cv;
  const headingTracking =
    locale === "ar" ? "tracking-normal" : "tracking-[0.2em]";

  return (
    <section
      ref={sectionRef}
      id="timeline"
      aria-label={timeline.ariaLabel}
      className="relative mx-auto max-w-[1100px] px-6 pb-24"
    >
      {/* Desktop central vertical axis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-[#27272A] md:block"
      />
      <div
        ref={fillRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 hidden w-[2px] -translate-x-1/2 md:block"
        style={{
          height: "0%",
          background: "linear-gradient(#22D3EE, #6366F1)",
          boxShadow: "0 0 12px #22D3EE",
        }}
      />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-24 md:gap-y-12">
        <ScrollReveal direction="left">
          <article className="h-full rounded-[20px] border border-[#27272A] bg-[#121216] p-8">
            <h2
              className={`font-display m-0 mb-3 text-sm font-bold text-[#22D3EE] ${headingTracking}`}
            >
              {about.heading}
            </h2>
            <p className="m-0 text-[#D4D4D8]">{about.body}</p>
          </article>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <article className="h-full rounded-[20px] border border-[#27272A] bg-[#121216] p-8">
            <h2
              className={`font-display m-0 mb-3 text-sm font-bold text-[#22D3EE] ${headingTracking}`}
            >
              {experience.heading}
            </h2>
            <h3 className="m-0 text-[20px] font-medium text-[#F4F4F5]">
              {experience.role}
            </h3>
            <p className="m-0 mb-4 mt-1 text-[#A1A1AA]">
              {experience.company} ·{" "}
              <a
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-block no-underline hover:underline"
              >
                {experience.domain}
              </a>{" "}
              · {experience.duration}
            </p>
            <ul className="m-0 grid list-disc gap-2 ps-5 text-[#D4D4D8]">
              {experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </ScrollReveal>

        <ScrollReveal direction="left">
          <article className="h-full rounded-[20px] border border-[#27272A] bg-[#121216] p-8">
            <h2
              className={`font-display m-0 mb-3 text-sm font-bold text-[#22D3EE] ${headingTracking}`}
            >
              {languagesAndInterests.heading}
            </h2>
            <div className="mb-4 space-y-1">
              {languagesAndInterests.languages.map((entry) => (
                <p key={entry.language} className="m-0">
                  <strong className="font-medium text-[#F4F4F5]">
                    {entry.language}
                  </strong>{" "}
                  <span className="text-[#A1A1AA]">— {entry.proficiency}</span>
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {languagesAndInterests.interests.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#3F3F46] px-3 py-1 text-[13px] text-[#C7D2FE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <article className="h-full rounded-[20px] border border-[#27272A] bg-[#121216] p-8">
            <h2
              className={`font-display m-0 mb-3 text-sm font-bold text-[#22D3EE] ${headingTracking}`}
            >
              {education.heading}
            </h2>
            <h3 className="m-0 text-[20px] font-medium text-[#F4F4F5]">
              {education.degree}
            </h3>
            <p className="m-0 mb-4 mt-1 text-[#A1A1AA]">
              {education.institution}
            </p>
            <p className="m-0 text-[#D4D4D8]">{education.summary}</p>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
