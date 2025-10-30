"use client";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import dynamic from "next/dynamic";
const HeroSection = dynamic(() => import("./HeroSection"), {
  ssr: false,
  loading: () => <div className="skeleton-hero-section" />,
});
const FeaturesSection = dynamic(() => import("./FeaturesSection"), {
  ssr: false,
  loading: () => <div className="skeleton-features-section" />,
});
const CTASection = dynamic(() => import("./CTASection"), {
  ssr: false,
  loading: () => <div className="skeleton-cta-section" />,
});
export default function HomeClient() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
