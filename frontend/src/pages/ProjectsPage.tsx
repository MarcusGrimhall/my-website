import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import ContactDock from "@/components/ContactDock";
import "./ProjectsPage.css";

const ProjectsPage = () => {
  return (
    <main className="projects-page">
      <Navbar />
      <div className="projects-page-content">
        <Projects />
      </div>
      <ContactDock />
    </main>
  );
};

export default ProjectsPage;
