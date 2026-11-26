import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import IdentityCard from "@/components/IdentityCard";
import AboutSection from "@/components/AboutSection";
import PeriodicTableSkills from "@/components/PeriodicTableSkills";
import ProjectsSection from "@/components/ProjectsSection";
import EducationAndImpact from "@/components/EducationAndImpact";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050508] text-zinc-100">
      <Preloader />
      <Navbar />

      {/* Subtle ambient background grid */}
      <div className="bg-noise pointer-events-none fixed inset-0 z-0 opacity-40" />

      <main className="relative z-10">
        <HeroSection />
        <IdentityCard />
        <AboutSection />
        <PeriodicTableSkills />
        <ProjectsSection />
        <EducationAndImpact />
        <ContactSection />
      </main>
    </div>
  );
}
