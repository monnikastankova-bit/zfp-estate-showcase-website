import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { type Project } from "@/data/projects";
import { useLang } from "@/i18n/LanguageContext";
import { useProjectLabels } from "@/hooks/useProjectLabels";

type ViewMode = "gallery" | "list";

interface ProjectGalleryProps {
  projects: Project[];
  viewMode: ViewMode;
}

const cz = {
  viewProject: "Zobrazit projekt",
  noResults: "Nenalezeny žádné projekty pro zvolené filtry."
};

export const ProjectGallery = ({ projects, viewMode }: ProjectGalleryProps) => {
  const { lang } = useLang();
  const { getStatusLabel, getTypeLabel } = useProjectLabels();

  if (projects.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <p className="text-muted-foreground text-sm font-body">
          {cz.noResults}
        </p>
      </div>
    );
  }

  if (viewMode === "list") {
    return (
      <div className="space-y-px">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <Link
              to={`/${lang}/projekty/${project.slug}`}
              className="group flex items-center gap-6 py-6 border-b border-border/40 hover:bg-muted/20 transition-colors duration-300 cursor-pointer"
            >
              {/* Thumbnail */}
              <div className="w-24 h-16 shrink-0 overflow-hidden rounded-sm">
                <img
                  src={project.coverImage}
                  alt={project.nazev}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: project.imageFocalPoint || "50% 50%" }}
                />
              </div>
              
              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-base text-charcoal font-light truncate group-hover:text-stone transition-colors duration-300">
                  {project.nazev}
                </h3>
                <p className="mt-0.5 font-body text-xs text-muted-foreground truncate">
                  {project.mesto}
                </p>
              </div>
              
              {/* Status */}
              <span className="hidden sm:block font-body text-[10px] tracking-[0.1em] uppercase text-muted-foreground">
                {getTypeLabel(project.typ_projektu)}
              </span>
              
              {/* Arrow */}
              <ArrowRight className="w-4 h-4 text-stone opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0" />
            </Link>
          </motion.article>
        ))}
      </div>
    );
  }

  // Gallery view - uniform grid
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8 lg:gap-10">
      {projects.map((project, index) => (
        <motion.article
          key={project.id}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          className="group"
        >
          <Link to={`/${lang}/projekty/${project.slug}`} className="block cursor-pointer">
            {/* Image container - consistent 16:10 aspect ratio */}
            <div className="relative aspect-[16/10] overflow-hidden bg-muted/30 rounded-sm">
              <img
                src={project.coverImage}
                alt={project.nazev}
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:contrast-[1.03]"
                style={{ objectPosition: project.imageFocalPoint || "50% 50%" }}
                loading="lazy"
              />
              {/* Subtle hover vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            {/* Text content */}
            <div className="mt-5 space-y-1.5">
              {/* Type/Status label */}
              <span className="font-body text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                {getTypeLabel(project.typ_projektu)} · {getStatusLabel(project.stav_projektu)}
              </span>
              
              {/* Project name */}
              <h3 className="font-serif text-lg lg:text-xl text-charcoal font-light tracking-wide group-hover:text-stone transition-colors duration-300">
                {project.nazev}
              </h3>
              
              {/* Location */}
              <p className="font-body text-sm text-muted-foreground">
                {project.mesto}
              </p>
              
              {/* Hover CTA with underline */}
              <span className="inline-flex items-center gap-1.5 pt-2 font-body text-xs text-stone opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="border-b border-stone/40 group-hover:border-stone transition-colors">
                  {cz.viewProject}
                </span>
                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </motion.article>
      ))}
    </div>
  );
};
