import type { Metadata } from "next";
import "./globals.css";
import { ModeProvider } from "@/context/ModeContext";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import {
  playfair,
  dmSans,
  barlowCondensed,
  ibmPlexSans,
  atkinsonHyperlegible,
  instrumentSerif,
  geist,
} from "./fonts";

export const metadata: Metadata = {
  title: "Jade Lawrence S. Arcenal — Web Developer",
  description:
    "Full-stack web developer building responsive, maintainable web applications with Next.js, React, TypeScript, and modern databases.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${playfair.variable} ${dmSans.variable} ${barlowCondensed.variable} ${ibmPlexSans.variable} ${atkinsonHyperlegible.variable} ${instrumentSerif.variable} ${geist.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ModeProvider>
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </ModeProvider>
      </body>
    </html>
  );
}
