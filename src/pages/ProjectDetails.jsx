import { Link, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import { useGithubProjects } from "../hooks/useGithubProjects";

export default function ProjectDetails() {
  const { id } = useParams();
  const { projects, loading, error, refetch } = useGithubProjects();

  const project = projects.find(
    (item) => String(item.id) === id || item.slug === id
  );

  if (loading) {
    return (
      <section className="min-h-screen bg-space text-white px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="h-10 w-2/3 max-w-md rounded bg-white/10 animate-pulse mb-4" />
          <div className="h-5 w-full max-w-2xl rounded bg-white/10 animate-pulse mb-2" />
          <div className="h-5 w-5/6 max-w-xl rounded bg-white/10 animate-pulse mb-10" />
          <div className="grid gap-4 sm:grid-cols-2 max-w-lg">
            <div className="h-12 rounded-full bg-white/10 animate-pulse" />
            <div className="h-12 rounded-full bg-white/10 animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen bg-space text-white px-6 py-16">
        <div className="max-w-2xl mx-auto text-center rounded-2xl border border-white/10 bg-white/5 p-8">
          <p className="text-lg mb-3">{error}</p>
          <p className="text-sm text-gray-400 mb-6">
            This project detail view depends on the GitHub repository feed.
          </p>
          <Button onClick={refetch}>Retry</Button>
        </div>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="min-h-screen bg-space text-white px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-2xl font-bold text-gold mb-3">Project not found.</p>
          <p className="text-gray-300 mb-8">
            The project ID does not match any repository currently exposed in the portfolio.
          </p>
          <Link to="/projects">
            <Button>Back to Projects</Button>
          </Link>
        </div>
      </section>
    );
  }

  const tech = Array.isArray(project.tech) ? project.tech.filter(Boolean) : [];

  return (
    <section className="min-h-screen bg-space text-white px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
          Repository Details
        </p>
        <h1 className="text-4xl font-bold text-gold mb-4">{project.name}</h1>
        <p className="max-w-2xl text-gray-300 mb-8 leading-relaxed">
          {project.description || "No description available for this repository."}
        </p>

        {tech.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {tech.map((item) => (
              <span
                key={item}
                className="text-xs px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-4">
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

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Live Demo
            </a>
          )}

          <Link to="/projects">
            <Button variant="ghost">Back</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
