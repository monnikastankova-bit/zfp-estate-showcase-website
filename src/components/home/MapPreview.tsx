import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";

const cz = {
  title: "Mapa projektů",
  subtitle: "Prozkoumejte naše projekty na interaktivní mapě České republiky",
  openMap: "Otevřít mapu",
  projectCount1: "aktivní projekt",
  projectCount234: "aktivní projekty",
  projectCount5plus: "aktivních projektů"
};

export const MapPreview = () => {
  const t = useT("home-map", cz);
  const { lang } = useLang();
  
  const getProjectCountLabel = () => {
    const count = projects.length;
    if (count === 1) return t("projectCount1");
    if (count >= 2 && count <= 4) return t("projectCount234");
    return t("projectCount5plus");
  };

  return (
    <section className="section-padding bg-sand">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-charcoal mb-4">{t("title")}</h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Map Preview Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[16/9] md:aspect-[21/9] bg-ivory border border-border overflow-hidden group"
        >
          {/* Stylized Map Preview */}
          <div className="absolute inset-0">
            {/* Czech Republic Outline - Simplified SVG */}
            <svg
              viewBox="0 0 800 500"
              className="absolute inset-0 w-full h-full opacity-15"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M150 200 C 200 150, 300 100, 400 120 C 500 140, 600 100, 700 150 C 750 200, 750 300, 700 350 C 650 400, 500 420, 400 400 C 300 380, 200 400, 150 350 C 100 300, 100 250, 150 200 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-stone"
              />
            </svg>

            {/* Project Points */}
            {projects.map((project, index) => {
              const positions = [
                { left: "55%", top: "35%" },
                { left: "58%", top: "25%" },
                { left: "45%", top: "70%" },
                { left: "70%", top: "65%" },
              ];
              const pos = positions[index] || positions[0];

              return (
                <motion.div
                  key={project.id}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.15, duration: 0.5 }}
                  className="absolute"
                  style={{ left: pos.left, top: pos.top }}
                >
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-charcoal" />
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-charcoal animate-ping opacity-20" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Overlay with CTA */}
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <Button variant="elegant" size="lg" asChild>
              <Link to={`/${lang}/mapa`}>{t("openMap")}</Link>
            </Button>
          </div>

          {/* Always visible CTA on mobile */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:hidden">
            <Button variant="elegant" size="default" asChild>
              <Link to={`/${lang}/mapa`}>{t("openMap")}</Link>
            </Button>
          </div>
        </motion.div>

        {/* Project Count */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-6 font-body"
        >
          {projects.length} {getProjectCountLabel()}
        </motion.p>
      </div>
    </section>
  );
};
