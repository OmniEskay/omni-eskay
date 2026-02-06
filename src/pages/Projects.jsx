import { projects } from "../features/projects/projectsData";
import ProjectCard from "../features/projects/ProjectCard";

export default function Projects() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl text-center mb-12">Projects</h2>

      <div className="flex flex-wrap justify-center gap-12">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
