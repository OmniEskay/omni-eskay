import { useState, useEffect } from "react";
import { projects as staticProjects } from "../features/projects/projectsData";
import ProjectCard from "../features/projects/ProjectCard";

export default function Projects() {
  const [projects, setProjects] = useState(staticProjects);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects");
        const data = await res.json();

        if (res.ok && data.data?.length) {
          const mapped = data.data.map((repo) => ({
            id: repo.name,
            name: repo.name,
            description: repo.description || "No description available.",
            tech: repo.topics?.length ? repo.topics : [repo.language].filter(Boolean),
            github: repo.url,
            live: null,
            stars: repo.stars,
          }));
          setProjects(mapped);
        }
      } catch {
        // keep static data on failure
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section className="py-20 px-6">
      <h2 className="text-4xl text-center mb-12">Projects</h2>

      {loading ? (
        <p className="text-center text-gray-400">Loading projects...</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
