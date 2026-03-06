"use client";

import { motion, LayoutGroup } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { AdvertisingPage } from "@/components/advertising/AdvertisingLayout";
import {
  BrandLayout,
  AdvertisingLayout,
  CorporateLayout,
  EcommerceLayout,
} from "@/components/layouts/ModeLayouts";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function SystemsPage() {
  const { mode, layout } = useMode();

  // Render sections based on sectionOrder from layout config
  const renderSections = () => {
    const sections: Record<string, React.ReactNode> = {
      hero: <Hero key="hero" />,
      work: <Work key="work" />,
      about: <About key="about" />,
      contact: <Contact key="contact" />,
    };

    return layout.sectionOrder.map((sectionId) => sections[sectionId]);
  };

  // Select layout based on mode
  const LayoutComponent =
    {
      brand: BrandLayout,
      advertising: AdvertisingLayout,
      corporate: CorporateLayout,
      ecommerce: EcommerceLayout,
      public: BrandLayout,
    }[mode] ?? BrandLayout;

  const isEcommerce = mode === "ecommerce";
  const isAdvertising = mode === "advertising";
  const backLinkClassName =
    mode === "advertising"
      ? "fixed top-4 left-4 z-60 text-xs font-semibold px-3 py-2 rounded-md border"
      : "fixed bottom-4 right-4 z-60 text-xs font-semibold px-3 py-2 rounded-md border";

  return (
    <LayoutGroup>
      {/* Mode-specific layout wrapper */}
      {isEcommerce ? (
        <EcommerceLayout />
      ) : isAdvertising ? (
        <AdvertisingLayout>
          <AdvertisingPage />
        </AdvertisingLayout>
      ) : (
        <LayoutComponent>{renderSections()}</LayoutComponent>
      )}
    </LayoutGroup>
  );
}
