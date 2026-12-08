"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { SkillCategoryId } from "@/data/cv";
import { ScrollReveal } from "@/components/ScrollReveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface CubeMotionState {
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  drag: boolean;
  lx: number;
  ly: number;
}

const CUBE_FACES = [
  "translateZ(42px)",
  "rotateY(180deg) translateZ(42px)",
  "rotateY(90deg) translateZ(42px)",
  "rotateY(-90deg) translateZ(42px)",
  "rotateX(90deg) translateZ(42px)",
  "rotateX(-90deg) translateZ(42px)",
] as const;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function SkillsSection() {
  const { cv, locale } = useLanguage();
  const isArabic = locale === "ar";

  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>("all");
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    cv.defaultSelectedSkill,
  );

  const sectionRef = useRef<HTMLElement>(null);
  const cubeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const rotStateRef = useRef<Record<string, CubeMotionState>>({});
  const prefersReducedMotion = usePrefersReducedMotion();

  const filteredSkills = useMemo(
    () =>
      cv.skills.filter(
        (skill) =>
          activeCategory === "all" || skill.category === activeCategory,
      ),
    [cv.skills, activeCategory],
  );

  const selectedSkill = useMemo(
    () =>
      cv.skills.find((skill) => skill.id === selectedSkillId) ?? cv.skills[0],
    [cv.skills, selectedSkillId],
  );

  // Scoped #skills-section scroll motion + idle/drag cube rotation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const getScrollSample = (): { target: number; inView: boolean } => {
      const vh = window.innerHeight || 800;
      const rect = section.getBoundingClientRect();
      const total = vh + rect.height;
      const raw = total > 0 ? (vh - rect.top) / total : 0;
      return {
        target: clamp01(raw),
        inView: raw > 0 && raw < 1,
      };
    };

    const initialSample = getScrollSample();
    let targetProgress = prefersReducedMotion ? 0 : initialSample.target;
    let smoothProgress = targetProgress;
    let inView = prefersReducedMotion ? false : initialSample.inView;

    section.setAttribute(
      "data-scroll-progress",
      smoothProgress.toFixed(4),
    );
    section.setAttribute("data-in-view", String(inView));

    if (prefersReducedMotion) {
      filteredSkills.forEach((skill) => {
        const el = cubeRefs.current[skill.id];
        const state =
          rotStateRef.current[skill.id] ??
          (rotStateRef.current[skill.id] = {
            rx: -20,
            ry: 30,
            vx: 0,
            vy: 0,
            drag: false,
            lx: 0,
            ly: 0,
          });
        if (el) {
          el.style.transform = `translate3d(0px, 0px, 0px) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg) rotateZ(0deg)`;
        }
      });
      return;
    }

    const onScroll = () => {
      const sample = getScrollSample();
      targetProgress = sample.target;
      inView = sample.inView;
      section.setAttribute("data-in-view", String(inView));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let rafId = 0;

    const tick = () => {
      // Smoothly approach clamped targetProgress (0 outside above, 0..1 inside, 1 outside below)
      const diff = targetProgress - smoothProgress;
      if (Math.abs(diff) < 0.0005) {
        smoothProgress = targetProgress;
      } else {
        smoothProgress += diff * 0.12;
      }

      section.setAttribute(
        "data-scroll-progress",
        smoothProgress.toFixed(4),
      );
      section.setAttribute("data-in-view", String(inView));

      const centered = (smoothProgress - 0.5) * 2; // -1 to 1 strictly across #skills-section
      const bell = Math.sin(smoothProgress * Math.PI); // 0 at edges, 1 at center

      filteredSkills.forEach((skill, idx) => {
        const el = cubeRefs.current[skill.id];
        if (!el) return;

        const r =
          rotStateRef.current[skill.id] ??
          (rotStateRef.current[skill.id] = {
            rx: -20,
            ry: 30 + idx * 12,
            vx: 0,
            vy: 0.4,
            drag: false,
            lx: 0,
            ly: 0,
          });

        if (!r.drag) {
          r.ry += r.vy;
          r.rx += r.vx;
          r.vx *= 0.95;
          r.vy = r.vy * 0.96 + 0.016;
        }

        const dir = idx % 2 === 0 ? 1 : -1;
        const scrollRotY = centered * (55 + (idx % 3) * 14) * dir;
        const scrollRotX = centered * 16 * -dir;
        const scrollTiltZ = centered * 7 * dir;
        const scrollTy = centered * -14;
        const scrollTz = bell * 16;

        el.style.transform = `translate3d(0px, ${scrollTy.toFixed(2)}px, ${scrollTz.toFixed(2)}px) rotateX(${(r.rx + scrollRotX).toFixed(2)}deg) rotateY(${(r.ry + scrollRotY).toFixed(2)}deg) rotateZ(${scrollTiltZ.toFixed(2)}deg)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [filteredSkills, prefersReducedMotion]);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${mx.toFixed(2)}%`);
    el.style.setProperty("--my", `${my.toFixed(2)}%`);
  };

  const applyImmediateReducedTransform = (skillId: string) => {
    if (!prefersReducedMotion) return;
    const el = cubeRefs.current[skillId];
    const r = rotStateRef.current[skillId];
    if (el && r) {
      el.style.transform = `translate3d(0px, 0px, 0px) rotateX(${r.rx.toFixed(2)}deg) rotateY(${r.ry.toFixed(2)}deg) rotateZ(0deg)`;
    }
  };

  const handlePointerDown = (
    skillId: string,
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    const r = rotStateRef.current[skillId];
    if (r) {
      r.drag = true;
      r.lx = e.clientX;
      r.ly = e.clientY;
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable in synthetic events
    }
    e.currentTarget.style.cursor = "grabbing";
    setSelectedSkillId(skillId);
  };

  const handlePointerMove = (
    skillId: string,
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    const r = rotStateRef.current[skillId];
    if (!r || !r.drag) return;

    const dx = e.clientX - r.lx;
    const dy = e.clientY - r.ly;
    r.ry += dx * 0.7;
    r.rx -= dy * 0.7;
    r.vy = dx * 0.35;
    r.vx = -dy * 0.35;
    r.lx = e.clientX;
    r.ly = e.clientY;
    applyImmediateReducedTransform(skillId);
  };

  const handlePointerUp = (
    skillId: string,
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    const r = rotStateRef.current[skillId];
    if (r) {
      r.drag = false;
    }
    e.currentTarget.style.cursor = "grab";
  };

  return (
    <section
      ref={sectionRef}
      id="skills-section"
      data-scroll-progress="0.0000"
      data-in-view="false"
      className="mx-auto max-w-[1100px] px-6 pb-24"
    >
      <ScrollReveal direction="up">
        <h2
          className={`font-display m-0 text-3xl font-bold text-[#F4F4F5] sm:text-[40px] ${
            isArabic ? "tracking-normal" : "tracking-[-0.01em]"
          }`}
        >
          {cv.skillsSection.heading}
        </h2>
        <p className="m-0 mb-6 mt-2 text-[#A1A1AA]">
          {cv.skillsSection.subtitle}
        </p>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={cv.skillsSection.filterAriaLabel}
          className="mb-6 flex flex-wrap gap-2"
        >
          {cv.skillCategories.map((categoryId) => {
            const isActive = categoryId === activeCategory;
            return (
              <button
                key={categoryId}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(categoryId)}
                className={`interactive-btn min-h-[44px] cursor-pointer rounded-full border px-5 text-sm font-medium ${
                  isActive
                    ? "border-[#22D3EE] bg-[#22D3EE] text-[#09090B]"
                    : "border-[#3F3F46] bg-[#121216] text-[#F4F4F5] hover:border-[#22D3EE]/60"
                }`}
              >
                {cv.skillCategoryLabels[categoryId]}
              </button>
            );
          })}
        </div>

        {/* 3D Skills Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(190px,1fr))]">
          {filteredSkills.map((skill) => {
            const isSelected = skill.id === selectedSkill.id;
            return (
              <div
                key={skill.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onMouseMove={handleCardMouseMove}
                onMouseEnter={() => setSelectedSkillId(skill.id)}
                onClick={() => setSelectedSkillId(skill.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedSkillId(skill.id);
                  }
                }}
                className={`skill-card box-border cursor-pointer rounded-2xl border p-5 outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  isSelected
                    ? "border-[#22D3EE] shadow-[0_0_24px_rgba(34,211,238,0.14)]"
                    : "border-[#27272A]"
                }`}
              >
                <div
                  dir="ltr"
                  role="img"
                  aria-label={`${skill.name} ${cv.skillsSection.cubeAriaSuffix}`}
                  onPointerDown={(e) => handlePointerDown(skill.id, e)}
                  onPointerMove={(e) => handlePointerMove(skill.id, e)}
                  onPointerUp={(e) => handlePointerUp(skill.id, e)}
                  onPointerCancel={(e) => handlePointerUp(skill.id, e)}
                  className="flex h-[120px] cursor-grab touch-none items-center justify-center"
                  style={{ perspective: "560px" }}
                >
                  <div
                    ref={(el) => {
                      cubeRefs.current[skill.id] = el;
                    }}
                    data-cube={skill.name}
                    className="relative h-[84px] w-[84px]"
                    style={{
                      transformStyle: "preserve-3d",
                      transform:
                        "translate3d(0px, 0px, 0px) rotateX(-20deg) rotateY(30deg) rotateZ(0deg)",
                    }}
                  >
                    {CUBE_FACES.map((faceTransform) => (
                      <div
                        key={faceTransform}
                        className="cube-face"
                        style={{
                          transform: faceTransform,
                          background:
                            "linear-gradient(135deg, #1C1C22, #09090B)",
                          border: `2px solid ${skill.color}`,
                          color: skill.color,
                        }}
                      >
                        {skill.abbr}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-1 font-medium text-[#F4F4F5]">
                  {skill.name}
                </div>
                <div className="text-[13px] text-[#A1A1AA]">
                  {cv.skillCategoryLabels[skill.category]}
                </div>
              </div>
            );
          })}
        </div>

        {/* IN PRODUCTION Detail Panel */}
        <div
          aria-live="polite"
          className="mt-6 rounded-[20px] border border-[#6366F1] bg-[#121216] p-7 shadow-[0_0_40px_rgba(99,102,241,0.15)]"
        >
          <div
            className={`font-display text-[13px] font-medium text-[#22D3EE] ${
              isArabic ? "tracking-normal" : "tracking-[0.2em]"
            }`}
          >
            {cv.skillsSection.inProductionLabel} · {selectedSkill.name}
          </div>
          <p className="m-0 mt-2 max-w-[760px] text-[#D4D4D8]">
            {selectedSkill.productionNote}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
