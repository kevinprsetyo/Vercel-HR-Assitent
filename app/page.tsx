import dynamic from "next/dynamic";

import { Navbar } from "@/components/Navbar";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionSection } from "@/components/SolutionSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { InterviewPreview } from "@/components/InterviewPreview";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Hero = dynamic(() =>
  import("@/components/Hero").then((mod) => mod.Hero)
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <BenefitsSection />
      <InterviewPreview />
      <CTASection />
      <Footer />
    </div>
  );
}
