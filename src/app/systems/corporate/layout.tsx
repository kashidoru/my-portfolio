"use client";

import { CorporateLayout } from "@/components/layouts/ModeLayouts";

export default function CorporateModeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CorporateLayout>{children}</CorporateLayout>;
}
