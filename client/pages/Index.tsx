import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  ContactSection,
  FeaturesSection,
  FooterSection,
  HeroSection,
  HowItWorksSection,
  PricingSection,
  SmarterSection,
  StatisticsSection,
  TestimonialsSection,
} from "./home/sections";

export default function Index() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") return;

    const id = location.hash?.replace("#", "");
    if (!id) return;

    const element = document.getElementById(id);
    if (!element) return;

    // Let layout settle before scrolling.
    window.requestAnimationFrame(() => {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [location.hash, location.pathname]);

  return (
    <main className="h-full snap-y snap-mandatory overflow-y-auto scroll-smooth overscroll-contain">
      <HeroSection />
      <FeaturesSection />
      <SmarterSection />
      <HowItWorksSection />
      <StatisticsSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
