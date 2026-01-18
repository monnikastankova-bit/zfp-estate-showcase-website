import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects, getStatusLabel, getTypeLabel } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";

const cz = {
  title: "Projekty",
  all: "Všechny projekty"
};

export const ProjectsSection = () => {
  const t = useT("home-projects", cz);
  const { lang } = useLang();

  return (
    <section className="section-padding bg-ivory">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <h2 className="text-charcoal">{t("title")}</h2>
          <Button variant="minimal" asChild>
            <Link to={`/${lang}/projekty`}>{t("all")}</Link>
          </Button>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <Link to={`/${lang}/projekty/${project.slug}`} className="block">
                <div
                  className={`relative overflow-hidden ${
                    index === 0 ? "aspect-[21/9]" : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.coverImage}
                    alt={project.nazev}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-4 mb-3 text-xs font-body uppercase tracking-[0.1em] text-muted-foreground">
                    {getTypeLabel(project.typ_projektu) !== getStatusLabel(project.stav_projektu) && (
                      <>
                        <span>{getTypeLabel(project.typ_projektu)}</span>
                        <span>·</span>
                      </>
                    )}
                    <span>{getStatusLabel(project.stav_projektu)}</span>
                  </div>

                  <h3 className="text-charcoal group-hover:text-stone transition-colors duration-300">
                    {project.nazev}
                  </h3>

                  <p className="text-muted-foreground text-sm font-body mt-2">
                    {project.mesto}, {project.region}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
