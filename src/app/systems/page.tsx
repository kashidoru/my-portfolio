"use client";

import { motion, LayoutGroup } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { TransitionLink } from "@/components/motion/TransitionLink";
import {
  BrandLayout,
  AdvertisingLayout,
  CorporateLayout,
  PublicLayout,
} from "@/components/layouts/ModeLayouts";
import { ExplainerLine } from "@/components/ui/ExplainerLine";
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
  const LayoutComponent = {
    brand: BrandLayout,
    advertising: AdvertisingLayout,
    corporate: CorporateLayout,
    public: PublicLayout,
  }[mode];

  return (
    <LayoutGroup>
      {/* Systems Demo Header - consistent across all modes */}
      <div className="bg-neutral-900 text-white py-2">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-neutral-400">
            Design system demonstration
          </span>
          <TransitionLink
            href="/"
            className="text-xs text-neutral-400 hover:text-white transition-colors"
          >
            ← Back to main portfolio
          </TransitionLink>
        </div>
      </div>

      <ExplainerLine />

      {/* Mode-specific layout wrapper */}
      <LayoutComponent>{renderSections()}</LayoutComponent>
    </LayoutGroup>
  );
}
