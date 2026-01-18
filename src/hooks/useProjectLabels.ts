import { useT } from "@/i18n/useT";
import type { ProjectType, ProjectStatus } from "@/data/projects";
import { statusLabels, typeLabels } from "@/data/projects";

// Build CZ entries for translation
const cz = {
  // Status labels
  status_pripravovany: statusLabels.pripravovany,
  status_ve_vystavbe: statusLabels.ve_vystavbe,
  status_dokonceny: statusLabels.dokonceny,
  status_realizace_prodej: statusLabels.realizace_prodej,
  // Type labels
  type_rezidencni: typeLabels.rezidencni,
  type_investicni: typeLabels.investicni,
  type_akvizicni: typeLabels.akvizicni,
  type_elite: typeLabels.elite,
  type_pripravovany: typeLabels.pripravovany,
};

export function useProjectLabels() {
  const t = useT("project-labels", cz);

  return {
    getStatusLabel: (status: ProjectStatus): string => {
      return t(`status_${status}`);
    },
    getTypeLabel: (type: ProjectType): string => {
      return t(`type_${type}`);
    },
  };
}
