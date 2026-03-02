import type { Metadata } from "next";
import "./globals.css";
import { ModeProvider } from "@/context/ModeContext";
import { SplashTransition } from "@/components/motion/SplashTransition";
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
  title: "Jade Lawrence S. Arcenal — Junior Full-Stack Developer",
  description:
    "Full-stack developer building web and mobile systems with Next.js, Prisma, and MySQL. Featured project: Enterprise-grade library management system with React Native mobile app.",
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
          <SplashTransition>{children}</SplashTransition>
        </ModeProvider>
      </body>
    </html>
  );
}
