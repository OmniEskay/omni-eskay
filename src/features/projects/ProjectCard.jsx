import { useState } from "react";

export default function ProjectCard({ project }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  const liveUrl = project.liveUrl ?? project.live ?? null;
  const githubUrl = project.github ?? null;
  const { fallbackImage, name = "Untitled Project", description, tech = [] } = project;
  const safeTech = Array.isArray(tech) ? tech.filter(Boolean) : [];
  const primaryHref = liveUrl || githubUrl || null;

  const showIframe = liveUrl && !fallbackImage && !iframeError;
  const showFallback = !showIframe;

  return (
    <a
      href={primaryHref || "#"}
      target={primaryHref ? "_blank" : "_self"}
      rel={primaryHref ? "noopener noreferrer" : undefined}
      aria-disabled={!primaryHref}
      onClick={(event) => {
        if (!primaryHref) {
          event.preventDefault();
        }
      }}
      className="group block aspect-square rounded-2xl overflow-hidden relative
        border border-white/10 hover:border-gold/40
        shadow-lg hover:shadow-xl hover:shadow-gold/10
        transition-all duration-300 hover:scale-[1.03]
        focus:outline-none focus:ring-2 focus:ring-gold/50"
      aria-label={
        liveUrl
          ? `Open ${name} live site`
          : githubUrl
            ? `Open ${name} repository`
            : `${name} project`
      }
    >
      {/* ── Content layer ── */}

      {/* Loading skeleton */}
      {showIframe && !iframeLoaded && (
        <div className="absolute inset-0 z-10 animate-pulse bg-gray-800" />
      )}

      {/* Live preview iframe */}
      {showIframe && (
        <iframe
          src={liveUrl}
          title={name}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          className="w-full h-full pointer-events-none border-0"
          onLoad={() => setIframeLoaded(true)}
          onError={() => setIframeError(true)}
        />
      )}

      {/* Fallback: screenshot image */}
      {showFallback && fallbackImage && (
        <img
          src={fallbackImage}
          alt={`${name} preview`}
          className="w-full h-full object-cover"
        />
      )}

      {/* Fallback: styled placeholder */}
      {showFallback && !fallbackImage && (
        <div className="w-full h-full flex items-center justify-center
          bg-gradient-to-br from-[#0d1117] via-[#0b1020] to-[#05060a] relative overflow-hidden">
          {/* Decorative glow rings */}
          <div className="absolute w-48 h-48 rounded-full border border-gold/10
            top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-32 h-32 rounded-full border border-gold/15
            top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute inset-0 bg-nebula-glow opacity-20" />
          <span className="relative z-10 text-gold font-bold text-2xl text-center px-6 drop-shadow-lg
            tracking-wide">
            {name}
          </span>
        </div>
      )}

      {/* ── Hover overlay ── */}
      <div className="absolute inset-0 pointer-events-none
        opacity-0 group-hover:opacity-100 transition-opacity duration-300
        bg-gradient-to-t from-black/95 via-black/75 to-black/20
        flex flex-col justify-between p-5">

        {/* Top-right: Visit Site badge */}
        <div className="flex justify-end">
          {primaryHref && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-gold
              bg-black/60 border border-gold/30 rounded-full px-3 py-1 backdrop-blur-sm">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {liveUrl ? "Visit Site" : "View Repo"}
            </span>
          )}
        </div>

        {/* Bottom: name, description, tech */}
        <div>
          <h3 className="text-white text-lg font-bold mb-1.5 leading-snug">{name}</h3>
          {description && (
            <p className="text-gray-300 text-sm leading-relaxed mb-3 line-clamp-2">
              {description}
            </p>
          )}
          {safeTech.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {safeTech.map((t, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-0.5 rounded-full
                    bg-gold/10 border border-gold/25 text-gold font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </a>
  );
}
