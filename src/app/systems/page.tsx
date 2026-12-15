"use client";

import { LayoutGroup } from "framer-motion";
import { useMode } from "@/context/ModeContext";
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

  const renderSections = () => {
    const sections: Record<string, React.ReactNode> = {
      hero: <Hero key="hero" />,
      work: <Work key="work" />,
      about: <About key="about" />,
      contact: <Contact key="contact" />,
    };

    return layout.sectionOrder.map((sectionId) => sections[sectionId]);
  };

  const LayoutComponent =
    {
      brand: BrandLayout,
      advertising: AdvertisingLayout,
      corporate: CorporateLayout,
      ecommerce: EcommerceLayout,
      public: BrandLayout,
    }[mode] ?? BrandLayout;

  if (mode === "ecommerce") {
    return (
      <LayoutGroup>
        <EcommerceLayout />
      </LayoutGroup>
    );
  }

  if (mode === "advertising") {
    return (
      <LayoutGroup>
        <AdvertisingLayout>
          <AdvertisingPage />
        </AdvertisingLayout>
      </LayoutGroup>
    );
  }

  return (
    <LayoutGroup>
      <LayoutComponent>{renderSections()}</LayoutComponent>
    </LayoutGroup>
  );
}
