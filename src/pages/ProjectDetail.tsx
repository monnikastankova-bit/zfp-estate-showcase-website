import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ProjectInterestForm } from "@/components/forms/ProjectInterestForm";
import { ProjectDetailMap } from "@/components/project/ProjectDetailMap";
import { ProjectSinglePinMap } from "@/components/project/ProjectSinglePinMap";
import { ProjectStatusPills } from "@/components/project/ProjectStatusPills";
import { FeatureCard } from "@/components/FeatureCard";
import { Icon } from "@/components/Icon";
import { getProjectBySlug, type Project } from "@/data/projects";
import { getProjectV2BySlug, type ProjectV2, type ProjectBlock, type ProjectSection as SectionType } from "@/data/projectsV2";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";
import { Mail, Phone, Globe } from "lucide-react";

const cz = {
  sectionPrehled: "Přehled",
  sectionLokalita: "Lokalita",
  sectionKoncept: "Koncept a architektura",
  sectionBydleni: "Bydlení",
  sectionInvestice: "Investice a hodnota",
  sectionGalerie: "Galerie",
  sectionMapa: "Mapa",
  sectionZajem: "Zájem",
  type: "Typ",
  status: "Stav",
  location: "Lokalita",
  web: "Web projektu",
  visit: "Navštívit →",
  interestTitle: "Máte zájem o tento projekt?",
  interestSubtitle: "Vyplňte formulář a my se vám ozveme s dalšími informacemi.",
  notFound: "Projekt nenalezen",
  backToProjects: "Zpět na projekty",
  interestCta: "Zájem o projekt",
  galleryPlaceholder: "Galerie připravujeme",
};

// Section mapping for navigation
const sectionKeyToLabel: Record<string, string> = {
  prehled: "sectionPrehled",
  lokalita: "sectionLokalita",
  koncept: "sectionKoncept",
  bydleni: "sectionBydleni",
  investice: "sectionInvestice",
  galerie: "sectionGalerie",
  mapa: "sectionMapa",
  zajem: "sectionZajem",
};

// Block renderer component
const BlockRenderer = ({ block, project }: { block: ProjectBlock; project: ProjectV2 }) => {
  switch (block.type) {
    case "richText":
      return (
        <p className="text-muted-foreground font-body text-base leading-relaxed mb-6 max-w-3xl">
          {block.text}
        </p>
      );
    
    case "cards": {
      const cols = block.columns || 3;
      const gridClass = cols === 2 
        ? "grid-cols-1 md:grid-cols-2" 
        : cols === 4 
          ? "grid-cols-2 md:grid-cols-4" 
          : "grid-cols-2 md:grid-cols-3";
      
      return (
        <div className={`grid ${gridClass} gap-4 mb-6`}>
          {block.items.map((item, idx) => (
            <FeatureCard
              key={idx}
              title={item.title}
              desc={item.desc}
              icon={item.icon}
            />
          ))}
        </div>
      );
    }
    
    case "quote":
      return (
        <blockquote className="border-l-2 border-champagne pl-6 py-4 mb-6 bg-ivory/50">
          <p className="text-charcoal font-body italic text-lg leading-relaxed mb-2">
            "{block.quote}"
          </p>
          {block.by && (
            <cite className="text-warm-gray font-body text-sm not-italic">
              — {block.by}
            </cite>
          )}
        </blockquote>
      );
    
    case "galleryPlaceholders":
      return (
        <div className="space-y-8 mb-6">
          {block.groups.map((group, gIdx) => (
            <div key={gIdx}>
              <h4 className="text-charcoal font-display text-sm mb-3">{group.title}</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Array.from({ length: group.count }).map((_, idx) => (
                  <div
                    key={idx}
                    className="aspect-[4/3] bg-sand/40 flex items-center justify-center"
                  >
                    <span className="text-warm-gray/50 text-xs font-body">
                      {idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    
    case "galleryImages":
      return (
        <div className="mb-8">
          <h4 className="text-charcoal font-display text-sm mb-3">{block.title}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {block.images.map((image, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] overflow-hidden cursor-pointer group"
              >
                <img
                  src={image}
                  alt={`${block.title} - ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      );
    
    case "contactPerson":
      return (
        <div className="bg-ivory p-6 mt-6">
          <h4 className="text-charcoal font-display text-base mb-3">{block.name}</h4>
          <div className="space-y-2">
            <a
              href={`mailto:${block.email}`}
              className="flex items-center gap-2 text-warm-gray hover:text-charcoal transition-colors font-body text-sm"
            >
              <Mail className="w-4 h-4" />
              {block.email}
            </a>
            <a
              href={`tel:${block.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-warm-gray hover:text-charcoal transition-colors font-body text-sm"
            >
              <Phone className="w-4 h-4" />
              {block.phone}
            </a>
            {block.website && (
              <a
                href={`https://${block.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-warm-gray hover:text-charcoal transition-colors font-body text-sm"
              >
                <Globe className="w-4 h-4" />
                {block.website}
              </a>
            )}
          </div>
        </div>
      );
    
    case "interestForm":
      return (
        <ProjectInterestForm
          projectId={project.id}
          projectSlug={project.slug}
          projectName={project.name}
        />
      );
    
    case "singlePinMap":
      return (
        <ProjectSinglePinMap
          pin={project.mapPin}
          projectName={project.name}
        />
      );
    
    default:
      return null;
  }
};

// Section renderer component  
const SectionRenderer = ({ section, project, isAlt }: { section: SectionType; project: ProjectV2; isAlt: boolean }) => {
  const bgClass = isAlt ? "bg-sand/30" : "";
  const isZajem = section.key === "zajem";
  
  if (isZajem) {
    // Special styling for interest section
    return (
      <section id={section.key} className="py-10 md:py-14 bg-stone">
        <div className="container-luxury">
          <div className="max-w-2xl mx-auto">
            {section.heading && (
              <h2 className="text-white text-center mb-3">{section.heading}</h2>
            )}
            {section.lead && (
              <p className="text-white/80 font-body text-center mb-6">{section.lead}</p>
            )}
            {section.blocks?.map((block, idx) => (
              <div key={idx}>
                <BlockRenderer block={block} project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  return (
    <section id={section.key} className={`py-10 md:py-14 ${bgClass}`}>
      <div className="container-luxury">
        {section.heading && (
          <h2 className="text-charcoal mb-6">{section.heading}</h2>
        )}
        {section.lead && (
          <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8 max-w-3xl">
            {section.lead}
          </p>
        )}
        {section.blocks?.map((block, idx) => (
          <BlockRenderer key={idx} block={block} project={project} />
        ))}
      </div>
    </section>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  
  // Try new V2 format first, then fall back to legacy
  const projectV2 = getProjectV2BySlug(slug || "");
  const projectLegacy = getProjectBySlug(slug || "");
  
  const [activeSection, setActiveSection] = useState("prehled");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const t = useT("project-detail", cz);
  const { lang } = useLang();

  // Get sections for navigation
  const sections = projectV2
    ? projectV2.sections.map((s) => ({ id: s.key, label: s.label }))
    : [
        { id: "prehled", key: "sectionPrehled" },
        { id: "lokalita", key: "sectionLokalita" },
        { id: "koncept", key: "sectionKoncept" },
        { id: "bydleni", key: "sectionBydleni" },
        { id: "investice", key: "sectionInvestice" },
        { id: "galerie", key: "sectionGalerie" },
        { id: "mapa", key: "sectionMapa" },
        { id: "zajem", key: "sectionZajem" },
      ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  // Handle not found
  if (!projectV2 && !projectLegacy) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-charcoal mb-4">{t("notFound")}</h1>
          <Button variant="goldOutline" asChild>
            <Link to={`/${lang}/projekty`}>{t("backToProjects")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: "smooth",
      });
    }
  };

  // ============ RENDER V2 FORMAT ============
  if (projectV2) {
    const galleryImages = projectV2.galleryImages || [];
    
    return (
      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="relative min-h-[70vh]">
          <div className="absolute inset-0">
            {projectV2.coverImage ? (
              <img
                src={projectV2.coverImage}
                alt={projectV2.name}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-sand/40" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
          </div>

          <div className="absolute inset-0 flex items-end pb-12">
            <div className="container-luxury">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <ProjectStatusPills
                  statusPrimary={projectV2.status}
                  statusSecondary={null}
                  variant="dark"
                  className="mb-3"
                />
                <h1 className="text-white mb-2 drop-shadow-md">{projectV2.name}</h1>
                {projectV2.meta.totalArea !== "–" && projectV2.meta.units !== "–" ? (
                  <p className="text-white/90 text-lg font-body mb-5 drop-shadow-sm">
                    {projectV2.meta.totalArea} · {projectV2.meta.units} jednotek
                  </p>
                ) : projectV2.meta.units !== "–" ? (
                  <p className="text-white/90 text-lg font-body mb-5 drop-shadow-sm">
                    {projectV2.meta.units} jednotek
                  </p>
                ) : null}
                <Button
                  variant="hero"
                  size="lg"
                  onClick={() => scrollToSection("zajem")}
                >
                  {t("interestCta")}
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Sticky Subnav */}
        <nav className="sticky top-20 z-40 bg-white border-b border-border">
          <div className="container-luxury">
            <div className="flex overflow-x-auto scrollbar-hide gap-6 py-3">
              {projectV2.sections.map((section) => (
                <button
                  key={section.key}
                  onClick={() => scrollToSection(section.key)}
                  className={`whitespace-nowrap text-sm font-body transition-colors duration-300 ${
                    activeSection === section.key
                      ? "text-stone font-medium"
                      : "text-warm-gray hover:text-charcoal"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Content Sections */}
        <main>
          {projectV2.sections.map((section, idx) => {
            // For galerie section, render actual images if available
            if (section.key === "galerie" && galleryImages.length > 0) {
              return (
                <section key={section.key} id={section.key} className="py-10 md:py-14 bg-sand/30">
                  <div className="container-luxury">
                    <h2 className="text-charcoal mb-6">{section.heading || t("sectionGalerie")}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {galleryImages.map((image, imgIdx) => (
                        <motion.div
                          key={imgIdx}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: imgIdx * 0.1 }}
                          className="aspect-[16/10] overflow-hidden cursor-pointer group"
                          onClick={() => {
                            setLightboxIndex(imgIdx);
                            setLightboxOpen(true);
                          }}
                        >
                          <img
                            src={image}
                            alt={`${projectV2.name} - ${imgIdx + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </motion.div>
                      ))}
                    </div>
                    {/* Also render placeholders if defined */}
                    {section.blocks?.map((block, blockIdx) => (
                      <div key={blockIdx} className="mt-8">
                        <BlockRenderer block={block} project={projectV2} />
                      </div>
                    ))}
                  </div>
                </section>
              );
            }
            
            return (
              <SectionRenderer
                key={section.key}
                section={section}
                project={projectV2}
                isAlt={idx % 2 === 1}
              />
            );
          })}
        </main>

        {/* Lightbox */}
        {lightboxOpen && galleryImages.length > 0 && (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-white/70"
              onClick={() => setLightboxOpen(false)}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={galleryImages[lightboxIndex]}
              alt={`${projectV2.name} - ${lightboxIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            {galleryImages.length > 1 && (
              <>
                <button
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-white/70"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
                  }}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-white/70"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
                  }}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>
        )}

        <Footer />
      </div>
    );
  }

  // ============ RENDER LEGACY FORMAT ============
  // (keep existing logic for projects not yet migrated to V2)
  const project = projectLegacy!;
  const strukturovany = project.strukturovany_obsah;

  // Legacy sections for navigation
  const legacySections = [
    { id: "prehled", key: "sectionPrehled" },
    { id: "lokalita", key: "sectionLokalita" },
    { id: "koncept", key: "sectionKoncept" },
    { id: "bydleni", key: "sectionBydleni" },
    { id: "investice", key: "sectionInvestice" },
    { id: "galerie", key: "sectionGalerie" },
    { id: "mapa", key: "sectionMapa" },
    { id: "zajem", key: "sectionZajem" },
  ];

  // Icon arrays for legacy format
  const lokalitaIcons = ["trees", "bus", "mapPin", "users"] as const;
  const konceptIcons = ["sparkles", "leaf", "sparkles", "award", "shield", "leaf"] as const;
  const bydleniIcons = ["home", "car", "home", "sofa", "key", "sparkles"] as const;
  const investiceIcons = ["trendingUp", "shield", "trendingUp", "award", "briefcase"] as const;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[400px]">
        <div className="absolute inset-0">
          <img
            src={project.coverImage}
            alt={project.nazev}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 overlay-cinematic" />
        </div>

        <div className="absolute inset-0 flex items-end pb-10">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <ProjectStatusPills
                statusPrimary={project.statusPrimary}
                statusSecondary={project.statusSecondary}
                variant="dark"
                className="mb-3"
              />
              <h1 className="text-white mb-2 drop-shadow-md">{project.nazev}</h1>
              <p className="text-white/90 text-lg font-body mb-4 drop-shadow-sm">
                {project.mesto}, {project.region}
              </p>
              <Button
                variant="hero"
                size="lg"
                onClick={() => scrollToSection("zajem")}
              >
                {t("interestCta")}
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sticky Subnav */}
      <nav className="sticky top-20 z-40 bg-white border-b border-border">
        <div className="container-luxury">
          <div className="flex overflow-x-auto scrollbar-hide gap-6 py-3">
            {legacySections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`whitespace-nowrap text-sm font-body transition-colors duration-300 ${
                  activeSection === section.id
                    ? "text-stone font-medium"
                    : "text-warm-gray hover:text-charcoal"
                }`}
              >
                {t(section.key)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content Sections - Legacy Format */}
      <main>
        {/* Přehled */}
        <section id="prehled" className="py-10 md:py-14">
          <div className="container-luxury">
            <h2 className="text-charcoal mb-6">{t("sectionPrehled")}</h2>
            
            {strukturovany?.prehled?.intro && (
              <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8 max-w-3xl">
                {strukturovany.prehled.intro}
              </p>
            )}

            {strukturovany?.prehled?.infoCards ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {strukturovany.prehled.infoCards.map((card, idx) => (
                  <div key={idx} className="p-5 bg-ivory">
                    <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{card.label}</p>
                    <p className="text-charcoal font-display text-sm">{card.value}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-5 bg-ivory">
                  <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{t("status")}</p>
                  <p className="text-charcoal font-display text-sm">{project.statusPrimary}</p>
                </div>
                {project.statusSecondary && (
                  <div className="p-5 bg-ivory">
                    <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{t("type")}</p>
                    <p className="text-charcoal font-display text-sm">{project.statusSecondary}</p>
                  </div>
                )}
                <div className="p-5 bg-ivory">
                  <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{t("location")}</p>
                  <p className="text-charcoal font-display text-sm">{project.mesto}</p>
                </div>
                {project.web_projektu && (
                  <div className="p-5 bg-ivory">
                    <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{t("web")}</p>
                    <a
                      href={project.web_projektu}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone hover:underline font-body text-sm"
                    >
                      {t("visit")}
                    </a>
                  </div>
                )}
              </div>
            )}

            {strukturovany?.prehled?.featureCards && strukturovany.prehled.featureCards.length > 0 && (
              <div className="mb-6">
                <p className="text-xs text-warm-gray uppercase tracking-wider mb-3">Aktuální stav prodeje</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {strukturovany.prehled.featureCards.map((card, idx) => (
                    <div key={idx} className="p-4 bg-white border border-border">
                      <h4 className="text-charcoal font-display text-sm">{card.title}</h4>
                      {card.description && (
                        <p className="text-warm-gray text-xs font-body mt-1">{card.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <Button variant="goldOutline" onClick={() => scrollToSection("zajem")}>
                {t("interestCta")}
              </Button>
            </div>
          </div>
        </section>

        {/* Lokalita */}
        <section id="lokalita" className="py-10 md:py-14 bg-sand/30">
          <div className="container-luxury">
            <h2 className="text-charcoal mb-6">{t("sectionLokalita")}</h2>
            
            {strukturovany?.lokalita?.featureCards ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {strukturovany.lokalita.featureCards.map((card, idx) => (
                  <div key={idx} className="p-5 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                    <Icon name={lokalitaIcons[idx % lokalitaIcons.length]} className="w-6 h-6 text-champagne mb-3" />
                    <h4 className="text-charcoal font-display text-sm mb-1">{card.title}</h4>
                    {card.description && (
                      <p className="text-warm-gray text-xs font-body">{card.description}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground font-body leading-relaxed max-w-3xl">
                {project.detailni_popis.lokalita}
              </p>
            )}

            {strukturovany?.lokalita?.infoCards && strukturovany.lokalita.infoCards.length > 0 && (
              <div>
                {strukturovany.lokalita.intro && (
                  <p className="text-xs text-warm-gray uppercase tracking-wider mb-3">{strukturovany.lokalita.intro}</p>
                )}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {strukturovany.lokalita.infoCards.map((card, idx) => (
                    <div key={idx} className="p-4 bg-white shadow-sm">
                      <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{card.label}</p>
                      <p className="text-charcoal font-body text-sm">{card.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Koncept */}
        <section id="koncept" className="py-10 md:py-14">
          <div className="container-luxury">
            <h2 className="text-charcoal mb-6">{t("sectionKoncept")}</h2>
            
            {strukturovany?.koncept?.featureCards ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {strukturovany.koncept.featureCards.map((card, idx) => (
                  <div key={idx} className="p-5 bg-ivory shadow-sm hover:shadow-md transition-shadow duration-300">
                    <Icon name={konceptIcons[idx % konceptIcons.length]} className="w-5 h-5 text-champagne mb-3" />
                    <h4 className="text-charcoal font-display text-sm">{card.title}</h4>
                    {card.description && (
                      <p className="text-warm-gray text-xs font-body mt-1">{card.description}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : project.detailni_popis.koncept ? (
              <p className="text-muted-foreground font-body leading-relaxed max-w-3xl">
                {project.detailni_popis.koncept}
              </p>
            ) : (
              <p className="text-warm-gray font-body italic">Obsah připravujeme</p>
            )}
          </div>
        </section>

        {/* Bydlení */}
        <section id="bydleni" className="py-10 md:py-14 bg-sand/30">
          <div className="container-luxury">
            <h2 className="text-charcoal mb-6">{t("sectionBydleni")}</h2>
            
            {strukturovany?.bydleni?.featureCards ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {strukturovany.bydleni.featureCards.map((card, idx) => (
                  <div key={idx} className="p-5 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                    <Icon name={bydleniIcons[idx % bydleniIcons.length]} className="w-5 h-5 text-champagne mb-3" />
                    <h4 className="text-charcoal font-display text-sm">{card.title}</h4>
                    {card.description && (
                      <p className="text-warm-gray text-xs font-body mt-1">{card.description}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : project.detailni_popis.bydleni ? (
              <p className="text-muted-foreground font-body leading-relaxed max-w-3xl">
                {project.detailni_popis.bydleni}
              </p>
            ) : (
              <p className="text-warm-gray font-body italic">Obsah připravujeme</p>
            )}
          </div>
        </section>

        {/* Investice */}
        <section id="investice" className="py-10 md:py-14">
          <div className="container-luxury">
            <h2 className="text-charcoal mb-6">{t("sectionInvestice")}</h2>
            
            {strukturovany?.investice?.featureCards ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {strukturovany.investice.featureCards.map((card, idx) => (
                  <div key={idx} className="p-5 bg-ivory shadow-sm hover:shadow-md transition-shadow duration-300">
                    <Icon name={investiceIcons[idx % investiceIcons.length]} className="w-5 h-5 text-champagne mb-3" />
                    <h4 className="text-charcoal font-display text-sm">{card.title}</h4>
                    {card.description && (
                      <p className="text-warm-gray text-xs font-body mt-1">{card.description}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : project.detailni_popis.investice ? (
              <p className="text-muted-foreground font-body leading-relaxed max-w-3xl">
                {project.detailni_popis.investice}
              </p>
            ) : (
              <p className="text-warm-gray font-body italic">Obsah připravujeme</p>
            )}
          </div>
        </section>

        {/* Galerie */}
        <section id="galerie" className="py-10 md:py-14 bg-sand/30">
          <div className="container-luxury">
            <h2 className="text-charcoal mb-6">{t("sectionGalerie")}</h2>
            {project.galerie.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.galerie.map((image, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="aspect-[16/10] overflow-hidden cursor-pointer group"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setLightboxOpen(true);
                    }}
                  >
                    <img
                      src={image}
                      alt={`${project.nazev} - ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="aspect-[21/9] bg-ivory flex items-center justify-center">
                <p className="text-warm-gray font-body italic">{t("galleryPlaceholder")}</p>
              </div>
            )}
          </div>
        </section>

        {/* Mapa */}
        <section id="mapa" className="py-10 md:py-14">
          <div className="container-luxury">
            <h2 className="text-charcoal mb-6">{t("sectionMapa")}</h2>
            <ProjectDetailMap project={project} />
          </div>
        </section>

        {/* Zájem */}
        <section id="zajem" className="py-10 md:py-14 bg-stone">
          <div className="container-luxury">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-white text-center mb-3">{t("interestTitle")}</h2>
              <p className="text-white/80 font-body text-center mb-6">
                {t("interestSubtitle")}
              </p>

              <ProjectInterestForm 
                projectId={project.id}
                projectSlug={project.slug}
                projectName={project.nazev}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-white/70"
            onClick={() => setLightboxOpen(false)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={project.galerie[lightboxIndex]}
            alt={`${project.nazev} - ${lightboxIndex + 1}`}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {project.galerie.length > 1 && (
            <>
              <button
                className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-white/70"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev - 1 + project.galerie.length) % project.galerie.length);
                }}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-white/70"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev + 1) % project.galerie.length);
                }}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProjectDetail;
