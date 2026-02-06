import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <div
      className="relative group transition-all duration-200"
      aria-label={`${project.name} project card`}
    >
      <div
        className="w-64 h-64 rounded-full bg-gradient-to-br from-[#e8c670] via-[#d4af37] to-[#b8972e]
        flex items-center justify-center shadow-xl hover:shadow-2xl hover:shadow-[#d4af37]/30
        group-hover:scale-105 transition-all duration-300 ease-out
        ring-4 ring-[#d4af37]/20 group-hover:ring-[#d4af37]/45
        relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <span className="text-center font-bold text-white px-6 text-xl relative z-10 drop-shadow-lg">
          {project.name}
        </span>

        <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[#d4af37]/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-500" />
        <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#e8c670]/25 rounded-full blur-lg group-hover:blur-xl transition-all duration-500" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 rounded-full
        opacity-0 group-hover:opacity-100 transition-all duration-300
        flex flex-col items-center justify-center px-6
        bg-gradient-to-t from-[#8b6f1f]/95 via-[#a67c00]/92 to-[#b8972e]/88
        backdrop-blur-sm border-2 border-[#d4af37]/40
        group-hover:border-[#e8c670]/55"
      >
        <p className="mb-4 text-center text-[#fff9e6] text-base font-medium leading-snug line-clamp-3 drop-shadow">
          {project.description}
        </p>

        <div className="flex flex-wrap justify-center gap-2 max-w-full">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full
              bg-gradient-to-r from-[#d4af37]/25 to-[#b8972e]/35
              text-[#fff5d9] text-sm font-semibold
              border border-[#d4af37]/45"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 inset-x-0 flex justify-center">
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-2 px-4 py-2
          rounded-full bg-black/70 text-[#e8c670] text-sm font-semibold
          border border-[#e8c670]/40 backdrop-blur
          hover:bg-[#e8c670] hover:text-black
          transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-[#e8c670]/60"
        >
          View Details
          <svg
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
