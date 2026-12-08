"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ScrollRevealProps {
  direction: "left" | "right" | "up";
  className?: string;
  children: React.ReactNode;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * Smoothly glides elements inward from the sides (or upward) toward the center
 * based on scroll progress, settling with zero idle CPU usage and respecting
 * `prefers-reduced-motion: reduce`.
 */
export function ScrollReveal({
  direction,
  className = "",
  children,
}: ScrollRevealProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { dir } = useLanguage();

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const effectiveDirection =
      dir === "rtl"
        ? direction === "left"
          ? "right"
          : direction === "right"
            ? "left"
            : "up"
        : direction;

    if (prefersReducedMotion) {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.willChange = "auto";
      return;
    }

    const computeTarget = (): number => {
      const vh = window.innerHeight || 800;
      const rect = el.getBoundingClientRect();
      const raw = clamp01((vh * 0.96 - rect.top) / (vh * 0.36));

      // Guarantee bottom-of-page cards reach full visibility when scrolled to bottom.
      const scrollBottom = window.scrollY + vh;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 32 && rect.top < vh) {
        return 1;
      }
      return raw;
    };

    const applyTransform = (progress: number) => {
      const eased = 1 - Math.pow(1 - progress, 3);
      const isMobile = (window.innerWidth || 1024) < 768;
      const sideDist = isMobile ? 36 : 110;
      const upDist = 36;

      const dx =
        effectiveDirection === "left"
          ? -sideDist
          : effectiveDirection === "right"
            ? sideDist
            : 0;
      const dy = effectiveDirection === "up" ? upDist : 0;

      const tx = dx * (1 - eased);
      const ty = dy * (1 - eased);
      const scale = 0.95 + 0.05 * eased;

      el.style.opacity = eased.toFixed(4);
      if (eased >= 0.9999) {
        el.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
        el.style.willChange = "auto";
      } else {
        el.style.willChange = "transform, opacity";
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px) scale(${scale.toFixed(4)})`;
      }
    };

    let current = computeTarget();
    let target = current;
    let rafId = 0;

    applyTransform(current);

    const step = () => {
      rafId = 0;
      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
        applyTransform(current);
        return;
      }
      current += diff * 0.16;
      applyTransform(current);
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
  }, [direction, dir, prefersReducedMotion]);

  return (
    <div ref={elRef} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
}
