import { useParams } from "react-router-dom";
import { projects } from "../features/projects/projectsData";

export default function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <p className="text-center text-white">Project not found.</p>;
  }

  return (
    <section className="min-h-screen bg-space text-white px-6 py-16">
      <h1 className="text-4xl font-bold text-gold mb-4">{project.name}</h1>
      <p className="max-w-2xl text-gray-300 mb-6">{project.description}</p>

      <div className="flex gap-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            GitHub
          </a>
        )}

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Live Demo
          </a>
        )}
      </div>
    </section>
  );
}
