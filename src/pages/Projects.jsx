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
    <section className="relative py-24 px-6">
      {/* Background nebula glow */}
      <div className="absolute inset-0 bg-nebula-glow opacity-25 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-14 text-center">
          <h1 className="text-gold text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Projects
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            A selection of things I've built — click any card to visit the live site.
          </p>
          <div className="mt-6 mx-auto w-16 h-px bg-gold/40" />
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="aspect-square rounded-2xl animate-pulse
                  bg-white/5 border border-white/10"
              />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <p className="text-center text-gray-500">No projects to display.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
