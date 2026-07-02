"use client";

import HeroSection from "@/components/HeroSection";
import SelectedWorkSection from "@/components/SelectedWorkSection";
import WhatIBuildSection from "@/components/WhatIBuildSection";
import DesignProcessSection from "@/components/DesignProcessSection";
import WhySetteStudiosSection from "@/components/WhySetteStudiosSection";
import DemoGallerySection from "@/components/DemoGallerySection";
import FinalCTASection from "@/components/FinalCTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SelectedWorkSection />
      <WhatIBuildSection />
      <DesignProcessSection />
      <WhySetteStudiosSection />
      <DemoGallerySection />
      <FinalCTASection />
    </>
  );
}