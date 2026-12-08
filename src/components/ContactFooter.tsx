"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-[#22D3EE]"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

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

  const isExternalGithub = contact.githubUrl.startsWith("http");
  const isExternalLinkedin = contact.linkedinUrl.startsWith("http");

  return (
    <footer className="relative border-t border-[#27272A] bg-[#0D0D10]">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-8 px-6 py-12 sm:py-16 md:grid-cols-2 md:items-start md:gap-12">
        <div className="min-w-0">
          <h2 className="font-display m-0 text-2xl font-bold text-[#F4F4F5] sm:text-[32px]">
            {contact.heading}
          </h2>
          <p className="m-0 mt-2 max-w-[420px] text-[#A1A1AA]">
            {contact.subtext}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={contact.githubUrl}
              target={isExternalGithub ? "_blank" : undefined}
              rel={isExternalGithub ? "noopener noreferrer" : undefined}
              aria-label={contact.githubFieldLabel}
              title={contact.githubFieldLabel}
              className="interactive-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#3F3F46] bg-[#121216] text-[#F4F4F5] no-underline hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <GitHubIcon />
            </a>
            <a
              href={contact.linkedinUrl}
              target={isExternalLinkedin ? "_blank" : undefined}
              rel={isExternalLinkedin ? "noopener noreferrer" : undefined}
              aria-label={contact.linkedinFieldLabel}
              title={contact.linkedinFieldLabel}
              className="interactive-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#3F3F46] bg-[#121216] text-[#F4F4F5] no-underline hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <div className="grid min-w-0 gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#27272A] bg-[#121216] text-[#22D3EE]"
              title={contact.emailLabel}
            >
              <MailIcon />
              <span className="sr-only">{contact.emailLabel}</span>
            </span>
            <a
              href={`mailto:${contact.email}`}
              dir="ltr"
              className="min-w-0 break-all text-sm no-underline hover:underline sm:text-base rtl:text-right"
            >
              {contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={contact.copyAriaLabel}
              title={contact.copyButtonLabel}
              className="interactive-btn inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#3F3F46] bg-[#121216] text-[#F4F4F5] hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              {toastVisible ? <CheckIcon /> : <CopyIcon />}
            </button>
          </div>

          <div className="flex min-w-0 items-center gap-3">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#27272A] bg-[#121216] text-[#22D3EE]"
              title={contact.phoneLabel}
            >
              <PhoneIcon />
              <span className="sr-only">{contact.phoneLabel}</span>
            </span>
            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              dir="ltr"
              className="text-sm text-[#F4F4F5] no-underline hover:text-[#22D3EE] sm:text-base"
            >
              {contact.phone}
            </a>
          </div>

          <div className="flex min-w-0 items-center gap-3">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#27272A] bg-[#121216] text-[#22D3EE]"
              title={contact.locationLabel}
            >
              <MapPinIcon />
              <span className="sr-only">{contact.locationLabel}</span>
            </span>
            <span className="text-sm text-[#F4F4F5] sm:text-base">
              {contact.location}
            </span>
          </div>
        </div>
      </div>

      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-8 left-1/2 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl bg-[#22D3EE] px-5 py-3 text-center text-sm font-medium text-[#09090B] shadow-lg"
        >
          {contact.copiedToast}
        </div>
      )}
    </footer>
  );
}
