"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export function HeroHeader() {
  const { cv, locale } = useLanguage();
  const { hero } = cv;
  const isArabic = locale === "ar";

  return (
    <header className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-10 px-6 pb-16 pt-10 sm:gap-12 sm:pb-[72px] sm:pt-14">
      <div className="relative h-44 w-44 flex-none sm:h-[220px] sm:w-[220px]">
        <div
          aria-hidden="true"
          className="animate-conic-spin absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, #22D3EE, #6366F1, transparent 60%, #22D3EE)",
            boxShadow: "0 0 60px rgba(99, 102, 241, 0.35)",
          }}
        />
        <div className="absolute inset-[6px] overflow-hidden rounded-full bg-[#121216]">
          <Image
            src={hero.avatarUrl}
            alt={hero.name}
            fill
            priority
            sizes="(max-width: 640px) 176px, 220px"
            className="object-cover object-[50%_18%]"
          />
        </div>
      </div>

      <div className="min-w-0 flex-1 basis-[440px]">
        <h1
          className={`font-display m-0 text-5xl font-bold leading-none text-[#F4F4F5] sm:text-[72px] ${
            isArabic ? "tracking-normal" : "tracking-[-0.02em]"
          }`}
        >
          {hero.name}
        </h1>
        <p
          className={`font-display m-0 mt-3 text-lg font-medium text-[#22D3EE] sm:text-[20px] ${
            isArabic ? "tracking-normal" : "tracking-[0.28em]"
          }`}
        >
          {hero.role}
        </p>
        <p className="m-0 mt-5 max-w-[560px] text-[#D4D4D8]">{hero.summary}</p>
        <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-[#27272A] bg-[#121216] px-4 py-2 text-sm text-[#A1A1AA]">
          {hero.languages.map((lang, idx) => (
            <span key={lang.label} className="inline-flex items-center gap-3">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#6366F1]">
                  |
                </span>
              )}
              <span>
                {lang.label}:{" "}
                <strong className="font-medium text-[#F4F4F5]">
                  {lang.level}
                </strong>
              </span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
