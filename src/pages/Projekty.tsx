import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectsGalleryEditorial } from "@/components/projects/ProjectsGalleryEditorial";

const Projekty = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <ProjectsGalleryEditorial />
      <Footer />
    </div>
  );
};

export default Projekty;
