import ProjectCard from "../features/projects/ProjectCard";
import Button from "../components/ui/Button";
import { useGithubProjects } from "../hooks/useGithubProjects";

export default function Projects() {
  const { projects, loading, error, refetch } = useGithubProjects();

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
            A live view of my GitHub repositories, refreshed automatically from GitHub.
          </p>
          <div className="mt-6 mx-auto w-16 h-px bg-gold/40" />
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="aspect-square rounded-2xl border border-white/10 overflow-hidden
                  bg-gradient-to-br from-white/10 via-white/5 to-transparent animate-pulse"
              >
                <div className="h-full w-full p-5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <div className="h-6 w-24 rounded-full bg-white/10" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-6 w-3/4 rounded bg-white/10" />
                    <div className="space-y-2">
                      <div className="h-3 w-full rounded bg-white/10" />
                      <div className="h-3 w-5/6 rounded bg-white/10" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <div className="h-6 w-16 rounded-full bg-white/10" />
                      <div className="h-6 w-20 rounded-full bg-white/10" />
                      <div className="h-6 w-14 rounded-full bg-white/10" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="max-w-xl mx-auto text-center rounded-2xl border border-white/10 bg-white/5 p-8">
            <p className="text-lg text-white mb-3">{error}</p>
            <p className="text-sm text-gray-400 mb-6">
              The portfolio projects feed is temporarily unavailable.
            </p>
            <Button onClick={refetch}>Retry</Button>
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
