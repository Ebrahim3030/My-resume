"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      dir="ltr"
      className="pointer-events-none sticky top-4 z-40 mx-auto flex max-w-[1100px] justify-end px-6 pt-5"
    >
      <div
        role="group"
        aria-label="Language switcher"
        className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#27272A] bg-[#121216]/90 p-1 shadow-lg backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => setLocale("en")}
          aria-pressed={locale === "en"}
          className={`min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors ${
            locale === "en"
              ? "bg-[#22D3EE] text-[#09090B]"
              : "text-[#A1A1AA] hover:text-[#F4F4F5]"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLocale("ar")}
          aria-pressed={locale === "ar"}
          className={`min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors ${
            locale === "ar"
              ? "bg-[#22D3EE] text-[#09090B]"
              : "text-[#A1A1AA] hover:text-[#F4F4F5]"
          }`}
        >
          العربية
        </button>
      </div>
    </div>
  );
}
