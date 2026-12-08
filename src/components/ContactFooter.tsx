"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function ContactFooter() {
  const [toastVisible, setToastVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { cv } = useLanguage();
  const { contact } = cv;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(contact.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = contact.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        // Ignore fallback failure if clipboard is restricted
      }
    }

    setToastVisible(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  };

  const isExternalCv = contact.cvPdfUrl.startsWith("http");
  const isExternalGithub = contact.githubUrl.startsWith("http");
  const isExternalLinkedin = contact.linkedinUrl.startsWith("http");

  return (
    <footer className="relative border-t border-[#27272A] bg-[#0D0D10]">
      <div className="mx-auto flex max-w-[1100px] flex-wrap gap-10 px-6 py-16">
        <div className="min-w-0 flex-1 basis-[320px]">
          <h2 className="font-display m-0 text-[32px] font-bold text-[#F4F4F5]">
            {contact.heading}
          </h2>
          <p className="m-0 mb-5 mt-2 text-[#A1A1AA]">{contact.subtext}</p>
          <a
            href={contact.cvPdfUrl}
            target={isExternalCv ? "_blank" : undefined}
            rel={isExternalCv ? "noopener noreferrer" : undefined}
            className="interactive-btn inline-flex min-h-[44px] items-center rounded-[10px] px-6 font-medium text-[#09090B] no-underline hover:text-[#09090B]"
            style={{
              background: "linear-gradient(90deg, #22D3EE, #6366F1)",
            }}
          >
            {contact.downloadCvLabel}
          </a>
        </div>

        <div className="grid min-w-0 flex-1 basis-[420px] gap-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="min-w-[115px] text-[#A1A1AA]">
              {contact.emailLabel}
            </span>
            <a
              href={`mailto:${contact.email}`}
              dir="ltr"
              className="break-all no-underline hover:underline"
            >
              {contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={contact.copyAriaLabel}
              className="interactive-btn min-h-[44px] cursor-pointer rounded-[10px] border border-[#3F3F46] bg-[#121216] px-4 text-[13px] font-medium text-[#F4F4F5] hover:border-[#22D3EE]"
            >
              {contact.copyButtonLabel}
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="min-w-[115px] text-[#A1A1AA]">
              {contact.phoneLabel}
            </span>
            <span dir="ltr" className="text-[#F4F4F5]">
              {contact.phone}
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="min-w-[115px] text-[#A1A1AA]">
              {contact.locationLabel}
            </span>
            <span className="text-[#F4F4F5]">{contact.location}</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="min-w-[115px] text-[#A1A1AA]">
              {contact.githubFieldLabel}
            </span>
            <a
              href={contact.githubUrl}
              target={isExternalGithub ? "_blank" : undefined}
              rel={isExternalGithub ? "noopener noreferrer" : undefined}
              dir="ltr"
              className="no-underline hover:underline"
            >
              {contact.githubLabel}
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="min-w-[115px] text-[#A1A1AA]">
              {contact.linkedinFieldLabel}
            </span>
            <a
              href={contact.linkedinUrl}
              target={isExternalLinkedin ? "_blank" : undefined}
              rel={isExternalLinkedin ? "noopener noreferrer" : undefined}
              dir="ltr"
              className="no-underline hover:underline"
            >
              {contact.linkedinLabel}
            </a>
          </div>
        </div>
      </div>

      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#22D3EE] px-5 py-3 font-medium text-[#09090B] shadow-lg"
        >
          {contact.copiedToast}
        </div>
      )}
    </footer>
  );
}
