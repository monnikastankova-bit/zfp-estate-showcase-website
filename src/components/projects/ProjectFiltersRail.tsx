import { motion } from "framer-motion";
import { ChevronDown, X, LayoutGrid, List } from "lucide-react";
import { type ProjectType, type ProjectStatus } from "@/data/projects";
import { useProjectLabels } from "@/hooks/useProjectLabels";
import { useState } from "react";

type ViewMode = "gallery" | "list";

interface ProjectFiltersRailProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedType: ProjectType | "all";
  onTypeChange: (type: ProjectType | "all") => void;
  selectedStatus: ProjectStatus | "all";
  onStatusChange: (status: ProjectStatus | "all") => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  projectTypes: ProjectType[];
  projectStatuses: ProjectStatus[];
  isMobile?: boolean;
}

const cz = {
  label: "PROJEKTY",
  subtitle: "Kurátorský výběr developerských projektů.",
  search: "Hledat projekt...",
  allTypes: "Typ projektu",
  allStatus: "Stav projektu",
  clearFilters: "Zrušit filtry",
  gallery: "Galerie",
  list: "Seznam",
  filters: "Filtry"
};

export const ProjectFiltersRail = ({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedStatus,
  onStatusChange,
  viewMode,
  onViewModeChange,
  hasActiveFilters,
  onClearFilters,
  projectTypes,
  projectStatuses,
  isMobile = false
}: ProjectFiltersRailProps) => {
  const { getStatusLabel, getTypeLabel } = useProjectLabels();
  const [isOpen, setIsOpen] = useState(false);

  // Mobile collapsed version
  if (isMobile) {
    return (
      <div className="lg:hidden w-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between py-4 px-6 border-b border-border/40"
        >
          <span className="font-serif text-xs tracking-[0.2em] uppercase text-stone">
            {cz.label}
          </span>
          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-stone" />
            )}
            <ChevronDown 
              className={`w-4 h-4 text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
            />
          </div>
        </button>
        
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-6 py-6 border-b border-border/40 space-y-5 bg-card/50"
          >
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              {cz.subtitle}
            </p>
            
            {/* Search */}
            <input
              type="text"
              placeholder={cz.search}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-border/40 rounded-sm text-charcoal text-sm font-body placeholder:text-muted-foreground/60 focus:outline-none focus:border-stone/60 transition-colors"
            />
            
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <select
                value={selectedType}
                onChange={(e) => onTypeChange(e.target.value as ProjectType | "all")}
                className="flex-1 min-w-[140px] px-4 py-3 bg-white/60 backdrop-blur-sm border border-border/40 rounded-sm text-charcoal text-sm font-body focus:outline-none focus:border-stone/60 cursor-pointer"
              >
                <option value="all">{cz.allTypes}</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {getTypeLabel(type)}
                  </option>
                ))}
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => onStatusChange(e.target.value as ProjectStatus | "all")}
                className="flex-1 min-w-[140px] px-4 py-3 bg-white/60 backdrop-blur-sm border border-border/40 rounded-sm text-charcoal text-sm font-body focus:outline-none focus:border-stone/60 cursor-pointer"
              >
                <option value="all">{cz.allStatus}</option>
                {projectStatuses.map((status) => (
                  <option key={status} value={status}>
                    {getStatusLabel(status)}
                  </option>
                ))}
              </select>
            </div>

            {/* View mode toggle */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 p-1 bg-white/40 rounded-sm border border-border/30">
                <button
                  onClick={() => onViewModeChange("gallery")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-body transition-colors rounded-sm ${
                    viewMode === "gallery" 
                      ? "bg-white text-charcoal shadow-sm" 
                      : "text-muted-foreground hover:text-charcoal"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  {cz.gallery}
                </button>
                <button
                  onClick={() => onViewModeChange("list")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-body transition-colors rounded-sm ${
                    viewMode === "list" 
                      ? "bg-white text-charcoal shadow-sm" 
                      : "text-muted-foreground hover:text-charcoal"
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  {cz.list}
                </button>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={onClearFilters}
                  className="flex items-center gap-1.5 text-xs text-stone hover:text-charcoal transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  {cz.clearFilters}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // Desktop sticky rail
  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="hidden lg:block w-[300px] shrink-0"
    >
      <div className="sticky top-32 space-y-8">
        {/* Label */}
        <div className="space-y-4">
          <h2 className="font-serif text-xs tracking-[0.25em] uppercase text-stone">
            {cz.label}
          </h2>
          <p className="font-body text-sm text-muted-foreground leading-relaxed pr-6">
            {cz.subtitle}
          </p>
        </div>

        {/* Search */}
        <div className="space-y-6">
          <input
            type="text"
            placeholder={cz.search}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-0 py-2.5 bg-transparent border-b border-border/60 text-charcoal text-sm font-body placeholder:text-muted-foreground/50 focus:outline-none focus:border-stone/80 transition-colors"
          />
          
          {/* Type Filter */}
          <div className="space-y-2">
            <select
              value={selectedType}
              onChange={(e) => onTypeChange(e.target.value as ProjectType | "all")}
              className="w-full px-0 py-2.5 bg-transparent border-b border-border/60 text-charcoal text-sm font-body focus:outline-none focus:border-stone/80 cursor-pointer appearance-none"
              style={{ backgroundImage: "none" }}
            >
              <option value="all">{cz.allTypes}</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {getTypeLabel(type)}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value as ProjectStatus | "all")}
              className="w-full px-0 py-2.5 bg-transparent border-b border-border/60 text-charcoal text-sm font-body focus:outline-none focus:border-stone/80 cursor-pointer appearance-none"
              style={{ backgroundImage: "none" }}
            >
              <option value="all">{cz.allStatus}</option>
              {projectStatuses.map((status) => (
                <option key={status} value={status}>
                  {getStatusLabel(status)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* View mode toggle */}
        <div className="pt-4 space-y-4">
          <div className="flex items-center gap-1 p-1 bg-muted/30 rounded-sm w-fit">
            <button
              onClick={() => onViewModeChange("gallery")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-body transition-all duration-200 rounded-sm ${
                viewMode === "gallery" 
                  ? "bg-white text-charcoal shadow-sm" 
                  : "text-muted-foreground hover:text-charcoal"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              {cz.gallery}
            </button>
            <button
              onClick={() => onViewModeChange("list")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-body transition-all duration-200 rounded-sm ${
                viewMode === "list" 
                  ? "bg-white text-charcoal shadow-sm" 
                  : "text-muted-foreground hover:text-charcoal"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              {cz.list}
            </button>
          </div>

          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="flex items-center gap-1.5 text-xs text-stone hover:text-charcoal transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              {cz.clearFilters}
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
};
