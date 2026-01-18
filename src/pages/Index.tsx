import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TeamSection } from "@/components/home/TeamSection";
import { ContactTeaser } from "@/components/home/ContactTeaser";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SectionRail } from "@/components/ui/SectionRail";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const sections = [
  { id: "about", label: "O nás" },
  { id: "services", label: "Služby" },
  { id: "team", label: "Tým" },
  { id: "contact", label: "Kontakt" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <SectionRail sections={sections} />
      <main>
        <ErrorBoundary>
          <HeroSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <ScrollReveal>
            <section id="about">
              <AboutSection />
            </section>
          </ScrollReveal>
        </ErrorBoundary>
        <ErrorBoundary>
          <ScrollReveal delay={100}>
            <section id="services">
              <ServicesSection />
            </section>
          </ScrollReveal>
        </ErrorBoundary>
        <ErrorBoundary>
          <ScrollReveal delay={100}>
            <section id="team">
              <TeamSection />
            </section>
          </ScrollReveal>
        </ErrorBoundary>
        <ErrorBoundary>
          <ScrollReveal delay={100}>
            <section id="contact">
              <ContactTeaser />
            </section>
          </ScrollReveal>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
