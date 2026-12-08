import type { Metadata } from "next";
import { Cairo, Inter, Space_Grotesk } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ebrahim Ali — Full-Stack Developer | CV & Portfolio",
  description:
    "CV and Portfolio of Ebrahim Ali, Full-Stack Developer building performant Next.js & PostgreSQL web applications and interactive 3D web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${cairo.variable}`}
    >
      <body className="min-h-screen bg-[#09090B] font-sans text-[#F4F4F5] text-base leading-relaxed antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
