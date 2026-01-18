import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { type Project } from "@/data/projects";
import { useLang } from "@/i18n/LanguageContext";

interface ProjectFeaturedHeroProps {
  project: Project;
}

const cz = {
  viewProject: "Zobrazit projekt"
};

export const ProjectFeaturedHero = ({ project }: ProjectFeaturedHeroProps) => {
  const { lang } = useLang();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="mb-12 lg:mb-16"
    >
      <Link 
        to={`/${lang}/projekty/${project.slug}`}
        className="group block relative cursor-pointer"
      >
        {/* Full-width image with 16:10 ratio */}
        <div className="relative w-full aspect-[16/10] lg:aspect-[21/9] overflow-hidden rounded-sm">
          <img
            src={project.coverImage}
            alt={project.nazev}
            className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-[1.02] group-hover:contrast-[1.02]"
            style={{ objectPosition: project.imageFocalPoint || "50% 50%" }}
          />
          
          {/* Misty haze overlay - not black */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent" />
        </div>
        
        {/* Text overlay - bottom left */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-xl"
          >
            {/* Small label */}
            <span className="font-body text-[10px] tracking-[0.2em] uppercase text-stone/80">
              Výběr editora
            </span>
            
            {/* Project name */}
            <h2 className="mt-2 font-serif text-2xl lg:text-4xl text-charcoal font-light tracking-wide">
              {project.nazev}
            </h2>
            
            {/* Short description - one line */}
            <p className="mt-2 font-body text-sm lg:text-base text-charcoal/80 line-clamp-1">
              {project.kratky_popis}
            </p>
            
            {/* CTA */}
            <span className="inline-flex items-center gap-2 mt-5 font-body text-sm text-stone group-hover:text-charcoal transition-colors">
              <span className="border-b border-stone/40 group-hover:border-charcoal pb-0.5 transition-colors">
                {cz.viewProject}
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </motion.div>
        </div>
      </Link>
    </motion.section>
  );
};
